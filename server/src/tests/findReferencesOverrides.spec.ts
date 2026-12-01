import * as lpc from "./_namespaces/lpc.js";
import { checkAllFiles, createTestLanguageService } from "./harness.js";

/**
 * A function that overrides one in an inherited program is the same "method" as far as
 * a call through `->` is concerned: the driver dispatches by name. Find-references on
 * any definition in an inherit chain should find the others, and the calls typed
 * against any of them -- the way TypeScript treats a class method and its overrides.
 */

const base = `int query_x() { return 0; }
`;
const mid = `inherit "base";

int query_x() { return 1; }
`;
const leaf = `inherit "mid";

int query_x() { return ::query_x(); }
`;
const sibling = `inherit "base";

int query_x() { return 3; }
`;
const caller = `/**
 * @param {object "base.c"} ob
 */
int check(object ob) {
    return ob->query_x();
}
`;
const unrelated = `int query_x() { return 4; }

int use() { return query_x(); }
`;

const files = {
    "base.c": base,
    "mid.c": mid,
    "leaf.c": leaf,
    "sibling.c": sibling,
    "caller.c": caller,
    "unrelated.c": unrelated,
};

function referencedFiles(ls: lpc.LanguageService, fileName: string, pos: number) {
    const byFile = new Map<string, number>();
    for (const sym of ls.findReferences(fileName, pos) ?? []) {
        for (const ref of sym.references) {
            byFile.set(ref.fileName, (byFile.get(ref.fileName) ?? 0) + 1);
        }
    }
    return byFile;
}

function renamedFiles(ls: lpc.LanguageService, fileName: string, pos: number) {
    const byFile = new Map<string, number>();
    for (const loc of ls.findRenameLocations(fileName, pos, false, false) ?? []) {
        byFile.set(loc.fileName, (byFile.get(loc.fileName) ?? 0) + 1);
    }
    return byFile;
}

describe("find references across overrides in an inherit chain", () => {
    const { ls, abs } = checkAllFiles(createTestLanguageService(files), files);
    const at = (file: keyof typeof files) => files[file].indexOf("query_x");

    const expected = {
        [abs("base.c")]: 1,
        [abs("mid.c")]: 1,
        [abs("leaf.c")]: 2, // its definition and the `::query_x()` call
        [abs("sibling.c")]: 1,
        [abs("caller.c")]: 1,
    };

    it("finds the inherited definitions and base-typed calls from an override", () => {
        const byFile = referencedFiles(ls, abs("leaf.c"), at("leaf.c"));
        expect(Object.fromEntries(byFile)).toEqual(expected);
    });

    it("finds the overrides from the base definition", () => {
        const byFile = referencedFiles(ls, abs("base.c"), at("base.c"));
        expect(Object.fromEntries(byFile)).toEqual(expected);
    });

    it("finds the whole chain from a call typed against the base", () => {
        const pos = caller.indexOf("query_x");
        const byFile = referencedFiles(ls, abs("caller.c"), pos);
        expect(Object.fromEntries(byFile)).toEqual(expected);
    });

    it("leaves a same-named function in an unrelated program alone", () => {
        const byFile = referencedFiles(ls, abs("unrelated.c"), at("unrelated.c"));
        expect(Object.fromEntries(byFile)).toEqual({ [abs("unrelated.c")]: 2 });
    });

    it("renames the definitions and calls across the chain together", () => {
        const byFile = renamedFiles(ls, abs("mid.c"), at("mid.c"));
        expect(Object.fromEntries(byFile)).toEqual(expected);
    });
});

describe("find references does not link a function to a private one it cannot override", () => {
    const files = {
        "base.c": `private int query_x() { return 0; }

int use() { return query_x(); }
`,
        "child.c": `inherit "base";

int query_x() { return 1; }
`,
    };
    const { ls, abs } = checkAllFiles(createTestLanguageService(files), files);

    it("keeps the child's function apart from the inherited private one", () => {
        const byFile = referencedFiles(ls, abs("child.c"), files["child.c"].indexOf("query_x"));
        expect(Object.fromEntries(byFile)).toEqual({ [abs("child.c")]: 1 });
    });

    it("keeps the private function's references in its own program", () => {
        const byFile = referencedFiles(ls, abs("base.c"), files["base.c"].indexOf("query_x"));
        expect(Object.fromEntries(byFile)).toEqual({ [abs("base.c")]: 2 });
    });
});
