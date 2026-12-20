import * as lpc from "./_namespaces/lpc.js";
import { checkAllFiles, createTestLanguageService } from "./harness.js";

function makeLanguageService(files: Record<string, string>) {
    return checkAllFiles(createTestLanguageService(files), files);
}

function renameCountsByFile(ls: lpc.LanguageService, fileName: string, pos: number) {
    const locations = ls.findRenameLocations(fileName, pos, false, false) ?? [];
    const byFile = new Map<string, number>();
    for (const loc of locations) {
        byFile.set(loc.fileName, (byFile.get(loc.fileName) ?? 0) + 1);
    }
    return byFile;
}

describe("LanguageService rename global var scope", () => {
    it("does not rename same-named globals in unrelated files", () => {
        const sourceA = `int foo;

test() {
    foo = 1;
    return foo;
}
`;
        const sourceB = `int foo;

other() {
    foo = 2;
    return foo;
}
`;
        const { ls, abs } = makeLanguageService({ "a.c": sourceA, "b.c": sourceB });
        const fileA = abs("a.c");
        const fileB = abs("b.c");

        const declPos = sourceA.indexOf("foo");
        const byFile = renameCountsByFile(ls, fileA, declPos);

        expect(byFile.get(fileB) ?? 0).toBe(0);
        expect(byFile.get(fileA)).toBe(3); // decl + 2 uses
    });

    it("renames inherited global var references in child files", () => {
        const sourceParent = `int foo;

test() {
    foo = 1;
    return foo;
}
`;
        const sourceChild = `inherit "parent";

child_fn() {
    foo = 2;
    return foo;
}
`;
        const { ls, abs } = makeLanguageService({ "parent.c": sourceParent, "child.c": sourceChild });
        const parent = abs("parent.c");
        const child = abs("child.c");

        const declPos = sourceParent.indexOf("foo");
        const byFile = renameCountsByFile(ls, parent, declPos);

        expect(byFile.get(parent)).toBe(3); // decl + 2 uses in parent
        expect(byFile.get(child)).toBe(2); // 2 uses in child
    });

    // A macro-expanded inherit path is flagged synthesized by the parser; the base-program
    // walk behind a file-global's rename has to resolve it like a literal one.
    describe.each([
        ["a macro", `#define PARENT "parent"\ninherit PARENT;\n`],
        ["a macro joined to a literal", `#define DIR "par"\ninherit DIR "ent";\n`],
    ])("when the inherit path comes from %s", (_label, inheritLines) => {
        const sourceParent = `int foo;

test() {
    foo = 1;
    return foo;
}
`;
        const sourceChild = `${inheritLines}
private string *exclude = ({ "." });

child_fn() {
    string *paths;
    paths -= exclude;
    foo = 2;
    return foo;
}
`;

        it("renames a global declared in the inheriting file", () => {
            const { ls, abs } = makeLanguageService({ "parent.c": sourceParent, "child.c": sourceChild });
            const child = abs("child.c");

            const byFile = renameCountsByFile(ls, child, sourceChild.indexOf("exclude"));

            expect(byFile.get(child)).toBe(2); // decl + 1 use
            expect(byFile.get(abs("parent.c")) ?? 0).toBe(0);
        });

        it("renames an inherited global from its use in the inheriting file", () => {
            const { ls, abs } = makeLanguageService({ "parent.c": sourceParent, "child.c": sourceChild });

            const byFile = renameCountsByFile(ls, abs("child.c"), sourceChild.indexOf("foo"));

            expect(byFile.get(abs("parent.c"))).toBe(3); // decl + 2 uses in parent
            expect(byFile.get(abs("child.c"))).toBe(2); // 2 uses in child
        });
    });
});
