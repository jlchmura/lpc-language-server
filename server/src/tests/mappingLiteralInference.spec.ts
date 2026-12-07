import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, createTestLanguageService, hoverText, message } from "./harness.js";

/**
 * A mapping literal knows its keys, so its type carries a shape inferred from it, and a read
 * of a key it lists (`m.hp`, `m["hp"]`, `m?.hp`, `m?.["hp"]`, `m.?["hp"]`) has the type that
 * key was built with. The shape is open: a key it does not list reads as `mixed`.
 *
 * It is a fact about one value at one point, not a declaration, so:
 *  - writes are never checked against it: storing a string under an int key is ordinary LPC.
 *    Control flow follows a write through a named key, so a later read has the type written.
 *  - it is trusted only for a local (or parameter) read in its own function, until the
 *    mapping escapes -- is passed to a function, stored somewhere else, or used by a closure,
 *    after which code the checker cannot see may rewrite it -- or something writes through a
 *    key the checker cannot name (`m[k] = v`). A global is never trusted.
 *  - `0`, `({})` and `([])` are placeholders: they list a key but say nothing about it.
 *  - driver mode does not narrow variables, so it never reads through an inferred shape.
 */

type Mode = lpc.TypeCheckingMode;

function service(source: string, mode: Mode = "strict") {
    return createTestLanguageService({ "test.c": source }, { driverType: lpc.LanguageVariant.FluffOS, diagnostics: true, typeChecking: mode });
}

function diagnosticsOf(source: string, mode: Mode = "strict"): string[] {
    const { ls, abs } = service(source, mode);
    return allDiagnostics(ls, abs("test.c")).map(message);
}

/** The type of the variable initialized right before `marker` (`mixed v = <expr>; v;`). */
function typeAt(source: string, marker = "v; }", mode: Mode = "strict"): string | undefined {
    const { ls, abs } = service(source, mode);
    return hoverText(ls, abs("test.c"), source.lastIndexOf(marker), { collapse: true })?.replace(/^\(local var\) | v$/g, "");
}

const INT_TO_STRING = "Type 'int' is not assignable to type 'string'.";

describe("a shape inferred from a mapping literal", () => {
    describe("reads", () => {
        it("types a listed key through every access form", () => {
            const src = `void f() {\n    mapping m = ([ "hp": 10, "name": "x" ]);\n`
                + `    string a = m.hp;\n    string b = m["hp"];\n    string c = m?.hp;\n    string d = m?.["hp"];\n    string e = m.?["hp"];\n`
                + `    int g = m.name;\n}\n`;
            expect(diagnosticsOf(src)).toEqual([...Array(5).fill(INT_TO_STRING), "Type 'string' is not assignable to type 'int'."]);
        });

        it("reads a key it does not list as mixed", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); mixed v = m.sp; v; }`)).toBe("mixed");
        });

        it("reads through a key that is not a literal as mixed", () => {
            expect(typeAt(`void f(string k) { mapping m = ([ "hp": 10 ]); mixed v = m[k]; v; }`)).toBe("mixed");
        });

        it("types an int key", () => {
            expect(typeAt(`void f() { mapping m = ([ 1: "a" ]); mixed v = m[1]; v; }`)).toBe("string");
        });

        it("types a nested literal's keys", () => {
            expect(typeAt(`void f() { mapping m = ([ "stats": ([ "str": 10 ]) ]); mixed v = m.stats.str; v; }`)).toBe("int");
        });

        it("treats 0, ({}) and ([]) as placeholders", () => {
            const src = `void f() { mapping m = ([ "target": 0, "list": ({}), "map": ([]) ]);\n`
                + `    object o = m.target; string *l = m.list; mapping x = m.map; }\n`;
            expect(diagnosticsOf(src)).toEqual([]);
        });

        it("hovers the variable as the shape", () => {
            const src = `void f() { mapping m = ([ "hp": 10, "name": "x" ]); m; }`;
            const { ls, abs } = service(src);
            expect(hoverText(ls, abs("test.c"), src.lastIndexOf("m;"), { collapse: true })).toBe(`(local var) ([ "hp": int, "name": string ]) m`);
        });

        it("hovers a big literal by its key and value types", () => {
            const keys = Array.from({ length: 9 }, (_, i) => `"k${i}": 1`).join(", ");
            const src = `void f() { mapping m = ([ ${keys} ]); m; }`;
            const { ls, abs } = service(src);
            expect(hoverText(ls, abs("test.c"), src.lastIndexOf("m;"), { collapse: true })).toBe("(local var) ([ string: int ]) m");
        });
    });

    describe("writes", () => {
        it("never checks a write against it", () => {
            const src = `void f() { mapping m = ([ "hp": 10 ]); m.hp = "full"; m["hp"] = ({}); m.mp = 1; m["sp"] += 2; }`;
            expect(diagnosticsOf(src)).toEqual([]);
        });

        it("reads a key as what was last written to it, through either form", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m.hp = "full"; mixed v = m.hp; v; }`)).toBe("string");
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m["hp"] = "full"; mixed v = m.hp; v; }`)).toBe("string");
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m.hp = "full"; mixed v = m["hp"]; v; }`)).toBe("string");
        });

        it("narrows a bracket read after a bracket write, as it does a dot read", () => {
            expect(typeAt(`void f() { mapping m = ([]); m["hp"] = 5; mixed v = m["hp"]; v; }`)).toBe("int");
        });

        it("reads a reassigned variable through the new literal", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m = ([ "hp": "x" ]); mixed v = m.hp; v; }`)).toBe("string");
        });

        it("adds the keys of a literal added with += or +", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m += ([ "name": "x" ]); mixed v = m.name; v; }`)).toBe("string");
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m += ([ "name": "x" ]); mixed v = m.hp; v; }`)).toBe("int");
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); m = m + ([ "hp": "x" ]); mixed v = m.hp; v; }`)).toBe("string");
        });

        it("drops the shape when a mapping whose keys are unknown is added", () => {
            expect(typeAt(`void f(mapping o) { mapping m = ([ "hp": 10 ]); m += o; mixed v = m.hp; v; }`)).toBe("mixed");
        });

        it("drops the shape after a write through a key that is not a literal", () => {
            expect(typeAt(`void f(string k) { mapping m = ([ "hp": 10 ]); m[k] = "x"; mixed v = m.hp; v; }`)).toBe("mixed");
        });
    });

    describe("escapes", () => {
        const g = `void g(mapping x) {}\n`;

        it("is trusted before the mapping escapes, and not after", () => {
            const src = g + `void f() { mapping m = ([ "hp": 10 ]); string a = m.hp; g(m); string b = m.hp; }`;
            expect(diagnosticsOf(src)).toEqual([INT_TO_STRING]);
        });

        it("is not trusted once the mapping is stored in another variable or a container", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); mapping n = m; mixed v = m.hp; v; }`)).toBe("mixed");
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); mixed *a = ({ m }); mixed v = m.hp; v; }`)).toBe("mixed");
        });

        it("is not trusted once a closure uses the mapping", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); function fn = (: $(m)["hp"] = "x" :); mixed v = m.hp; v; }`)).toBe("mixed");
        });

        it("is not trusted in a loop that lets the mapping escape later in its body", () => {
            expect(typeAt(g + `void f() { mapping m = ([ "hp": 10 ]); while (1) { mixed v = m.hp; v; g(m); } }`, "v; g")).toBe("mixed");
        });

        it("stays trusted when an efun only looks at the mapping", () => {
            const src = `void f() { mapping m = ([ "hp": 10 ]); int n = sizeof(m); string *k = keys(m); printf("%O", m); mixed v = m.hp; v; }`;
            expect(typeAt(src)).toBe("int");
        });

        it("is not trusted once an efun hands the mapping to other code", () => {
            expect(typeAt(`void f() { mapping m = ([ "hp": 10 ]); call_out("g", 0, m); mixed v = m.hp; v; }`)).toBe("mixed");
        });

        it("stays trusted through LDMud's inspecting efuns, and m_delete only when its result is unused", () => {
            const ldmud = (body: string) => {
                const src = `void f() { mapping m = ([ "hp": 10 ]); ${body} mixed v = m["hp"]; v; }`;
                const { ls, abs } = createTestLanguageService({ "test.c": src }, { driverType: lpc.LanguageVariant.LDMud, diagnostics: true });
                return hoverText(ls, abs("test.c"), src.lastIndexOf("v; }"), { collapse: true });
            };
            expect(ldmud(`int n = mappingp(m) + widthof(m); mixed *k = m_indices(m); m_delete(m, "sp");`)).toBe("(local var) int v");
            expect(ldmud(`mapping n = m_delete(m, "sp");`)).toBe("(local var) mixed v");
        });

        it("stays trusted for a key whose own value escaped", () => {
            // `g(m.hp)` hands out an int; only what is under `m.stats` can be changed through `s`.
            const src = g + `void f() { mapping m = ([ "hp": 10, "stats": ([ "str": 1 ]) ]); g(m.hp); mapping s = m.stats;\n`
                + `    mixed v = m.hp; v; mixed w = m.stats.str; w; }`;
            expect(typeAt(src, "v; m")).toBe("int");
            expect(typeAt(src, "w; }")).toBe("mixed w");
        });

        it("is not trusted for a global, which any function may change", () => {
            expect(typeAt(`mapping data = ([ "hp": 10 ]);\nvoid f() { mixed v = data.hp; v; }`)).toBe("mixed");
        });

        it("is not trusted in a closure reading the outer function's mapping", () => {
            const src = `void f() { mapping m = ([ "hp": 10 ]); function fn = (: $(m).hp :); }`;
            expect(diagnosticsOf(src)).toEqual([]);
        });
    });

    describe("branches", () => {
        it("joins two literals into one shape, so the mapping stays a mapping", () => {
            const src = `void f(int c) { mapping m; if (c) m = ([ "a": 1, "b": 2 ]); else m = ([ "b": "s" ]);\n`
                + `    mixed v = m.b; v; mixed w = m.a; w;\n    foreach (string k, mixed x in m) {}\n    m += ([ "z": 1 ]);\n}\n`;
            expect(diagnosticsOf(src)).toEqual([]);
            expect(typeAt(src, "v; m")).toBe("string | int");
            // A literal that leaves a key out does not hold it, and a missing key reads 0.
            expect(typeAt(src, "w;\n")).toBe("int w");
        });
    });

    describe("driver mode", () => {
        it("never reads through an inferred shape", () => {
            const src = `void f() { mapping m = ([ "hp": 10 ]); string a = m.hp; string b = m["hp"]; }`;
            expect(diagnosticsOf(src, "driver")).toEqual([]);
        });

        it("lets a value narrowed to an empty literal take any key (glpu adm/daemons/signal.c)", () => {
            // A bracket write now narrows a bracket read; the read is `mixed` in driver mode, and
            // `mixed` was "cannot be used as an index type" for an object key.
            const src = `void f(object ob, int sig, string func) { mapping slots = ([]);\n`
                + `    if (!mapp(slots[sig])) slots[sig] = ([]);\n    slots[sig][ob] = func;\n    slots.a = ([]);\n    slots.a[ob] = func;\n    mixed x; x[ob] = 1; }`;
            expect(diagnosticsOf(src, "driver")).toEqual([]);
            expect(diagnosticsOf(src, "strict")).toEqual([]);
        });
    });

    describe("a declared shape", () => {
        it("is still what a variable initialized with a literal holds", () => {
            const src = `void f() {\n    /** @type {([ "hp": int ])} */\n    mapping m = ([ "hp": 10 ]);\n    string a = m.hp;\n}\n`;
            expect(diagnosticsOf(src)).toEqual([INT_TO_STRING]);
        });
    });
});

describe("completions after a FluffOS mapping's `.`", () => {
    function completions(raw: string, mode: Mode = "strict", driverType = lpc.LanguageVariant.FluffOS) {
        const position = raw.indexOf("|");
        const source = raw.replace("|", "");
        const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true, typeChecking: mode });
        const info = ls.getCompletionsAtPosition(abs("test.c"), position, {});
        return {
            names: (info?.entries ?? []).map(e => e.name).sort(),
            info,
            detail: (name: string) => ls.getCompletionEntryDetails(abs("test.c"), position, name, undefined, undefined, undefined, undefined)
                ?.displayParts.map(p => p.text).join(""),
        };
    }

    it("offers a literal's keys, with their types", () => {
        const { names, info, detail } = completions(`void f() {\n    mapping m = ([ "hp": 10, "name": "x" ]);\n    m.|\n}`);
        expect(names).toEqual(["hp", "name"]);
        expect(info?.isNewIdentifierLocation).toBe(true);
        expect(detail("hp")).toContain("int hp");
    });

    it("offers them after `?.` and while a key is half typed", () => {
        expect(completions(`void f() {\n    mapping m = ([ "hp": 10 ]);\n    m?.|\n}`).names).toEqual(["hp"]);
        expect(completions(`void f() {\n    mapping m = ([ "hp": 10, "mp": 1 ]);\n    mixed x = m.h|;\n}`).names).toEqual(["hp", "mp"]);
    });

    it("offers only keys that can follow a dot", () => {
        const { names } = completions(`void f() {\n    mapping m = ([ "hit-points": 1, "while": 2, "_ok": 3, 4: 5 ]);\n    m.|\n}`);
        expect(names).toEqual(["_ok"]);
    });

    it("offers a declared shape's keys", () => {
        const { names, detail } = completions(`void f() {\n    /** @type {([ "hp": int, "name": string ])} */\n    mapping m;\n    m.|\n}`);
        expect(names).toEqual(["hp", "name"]);
        expect(detail("name")).toContain("string name");
    });

    it("offers keys the function reads and writes, also after the mapping escaped", () => {
        const src = `void g(mapping x) {}\nvoid f(mapping p) {\n    int x = p.hp;\n    p["sp"] = 1;\n    g(p);\n    p += ([ "mp": 2 ]);\n    p.|\n}`;
        expect(completions(src).names).toEqual(["hp", "mp", "sp"]);
    });

    it("offers a global's keys from its initializer and every use in the file", () => {
        const src = `mapping data = ([ "name": "x" ]);\nvoid create() { data.level = 1; data += ([ "race": "elf" ]); }\nvoid f() {\n    data.|\n}`;
        expect(completions(src).names).toEqual(["level", "name", "race"]);
    });

    it("offers a nested mapping's keys", () => {
        const src = `void f() {\n    mapping m = ([ "stats": ([ "str": 10 ]) ]);\n    m.stats.wis = 1;\n    m.stats.|\n}`;
        expect(completions(src).names).toEqual(["str", "wis"]);
    });

    it("offers them in driver mode", () => {
        expect(completions(`void f() {\n    mapping m = ([ "hp": 10 ]);\n    m.|\n}`, "driver").names).toEqual(["hp"]);
    });

    it("offers nothing after `->`, which is not mapping access", () => {
        expect(completions(`void f() {\n    mapping m = ([ "hp": 10 ]);\n    m->|\n}`).names).toEqual([]);
    });

    it("offers nothing under LDMud, which has no mapping dot access", () => {
        expect(completions(`void f() {\n    mapping m = ([ "hp": 10 ]);\n    m.|\n}`, "strict", lpc.LanguageVariant.LDMud).names).not.toContain("hp");
    });

    it("types a key as a read of it at the cursor would be", () => {
        const head = `void g(mapping x) {}\nvoid f() {\n    mapping m = ([ "one": 1 ]);\n    m["three"] = "s";\n`;
        const here = completions(head + `    m.|\n}`);
        expect(here.names).toEqual(["one", "three"]);
        expect(here.detail("one")).toContain("int one");
        expect(here.detail("three")).toContain("string three");
        // Once the mapping escapes, the literal's types are no longer trusted.
        expect(completions(head + `    g(m);\n    m.|\n}`).detail("one")).toContain("mixed one");
    });

    describe("inside brackets", () => {
        const head = `void f() {\n    mapping m = ([ "one": 1, "hit-points": 3, 7: "x" ]);\n    m["three"] = "s";\n`;

        it("offers every key quoted, or as an int, after `m[`", () => {
            const { names, info, detail } = completions(head + `    mixed x = m[|];\n}`);
            expect(names).toEqual(expect.arrayContaining([`"one"`, `"hit-points"`, `"three"`, "7"]));
            const one = info!.entries.find(e => e.name === `"one"`)!;
            expect(one.insertText).toBe(`"one"`);
            expect(one.filterText).toBe("one");
            expect(detail(`"three"`)).toContain("string three");
        });

        it("replaces a name typed after `m[` with the quoted key", () => {
            const { info } = completions(head + `    mixed x = m[th|];\n}`);
            const three = info!.entries.find(e => e.name === `"three"`)!;
            expect(three.replacementSpan).toBeDefined();
        });

        it("offers the string keys inside `m[\"`", () => {
            const { names, detail } = completions(head + `    mixed x = m["|"];\n}`);
            expect(names).toEqual(["hit-points", "one", "three"]);
            expect(detail("one")).toContain("int one");
        });

        it("offers them under LDMud, which has bracket access", () => {
            const src = `void f() {\n    mapping m = ([ "one": 1 ]);\n    mixed x = m["|"];\n}`;
            expect(completions(src, "strict", lpc.LanguageVariant.LDMud).names).toEqual(["one"]);
        });

        it("offers nothing extra for an array", () => {
            const { names } = completions(`void f() {\n    int *a = ({ 1 });\n    mixed x = a[|];\n}`);
            expect(names.some(n => n.startsWith(`"`))).toBe(false);
        });
    });

    it("leaves a class's members as they were", () => {
        expect(completions(`class Foo { int a; string b; }\nvoid f() {\n    class Foo c = new(class Foo);\n    c.|\n}`).names).toEqual(["a", "b"]);
    });
});
