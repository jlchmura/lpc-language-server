import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * The loop variables of a foreach over a mapping used to be typed from a union of the key and
 * value types, whose members are sorted, so key and value could come out swapped. LDMud's own
 * mappings have neither type, so driver mode checks no loop variable against them.
 */
function diagnosticsFor(source: string, driverType: lpc.LanguageVariant, typeChecking: lpc.TypeCheckingMode = "driver"): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true, typeChecking });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

describe.each<lpc.TypeCheckingMode>(["driver", "strict"])("LDMud foreach over a mapping (%s)", (mode) => {
    const ok = (source: string) => expect(diagnosticsFor(source, lpc.LanguageVariant.LDMud, mode)).toEqual([]);

    it("gives declared key and value variables their own types, not swapped", () => {
        ok(`int f(string c) { foreach (int level, string name : ([ 21: "wiz", 2000: "sage" ])) if (name == c) return level; return 0; }\n`);
    });

    it("accepts a key variable alone", () => {
        ok(`int f() { foreach (int level : ([ 5: "a" ])) return level; return 0; }\n`);
    });

    it("accepts variables declared before the loop", () => {
        ok(`int f() { int level; string name; foreach (level, name : ([ 5: "a" ])) return level; return 0; }\n`);
    });

    it("accepts several values per key", () => {
        ok(`int f() { foreach (int level, string name, object who : ([ 5: "a"; 0 ])) return level; return 0; }\n`);
    });

    it("keeps a declared variable's type in the body", () => {
        expect(diagnosticsFor(`void f() { foreach (int k, mixed v : ([ 5: "a" ])) { string s = k; } }\n`, lpc.LanguageVariant.LDMud, mode)).toEqual([
            "2322: Type 'int' is not assignable to type 'string'.",
        ]);
    });

    it(mode === "driver" ? "does not check the types of the variables" : "checks each variable against its own position", () => {
        const expected = mode === "driver" ? [] : ["2322: Type 'int' is not assignable to type 'string'."];
        expect(diagnosticsFor(`void f() { foreach (string k, string v : ([ 5: "a" ])) ; }\n`, lpc.LanguageVariant.LDMud, mode)).toEqual(expected);
        expect(diagnosticsFor(`void f() { string k, v; foreach (k, v : ([ 5: "a" ])) ; }\n`, lpc.LanguageVariant.LDMud, mode)).toEqual(expected);
    });

    it("narrows a union variable to the type at its position", () => {
        ok(`string f() { foreach (int k, <int|string> v : ([ 5: "a" ])) { string s = v; return s; } return 0; }\n`);
    });

    it("takes the value's array type in a two-variable loop", () => {
        const expected = mode === "driver" ? [] : ["2322: Type 'int*' is not assignable to type 'string'."];
        expect(diagnosticsFor(`void f() { foreach (int k, string v : ([ 5: ({ 1 }) ])) ; }\n`, lpc.LanguageVariant.LDMud, mode)).toEqual(expected);
    });

    it("still requires something to assign to", () => {
        expect(diagnosticsFor(`void f() { foreach (1, int val : ([ "a": 1 ])) { } }\n`, lpc.LanguageVariant.LDMud, mode).map(d => d.slice(0, 4))).toContain("2487");
    });
});

describe("a parameter named new or this", () => {
    it.each(["new", "this"])("may be anywhere in LDMud (%s)", (name) => {
        expect(diagnosticsFor(`int f(string d, int ${name}) { return 1; }\n`, lpc.LanguageVariant.LDMud)).toEqual([]);
    });
});
