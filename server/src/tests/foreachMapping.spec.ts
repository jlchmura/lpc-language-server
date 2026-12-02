import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * The loop variables of a foreach over a mapping used to be typed from a union of the key and
 * value types, whose members are sorted, so key and value could come out swapped. Both drivers
 * bind them by position (checked against FluffOS's lpcc and LDMud 3.6).
 */
function diagnosticsFor(source: string, driverType: lpc.LanguageVariant, typeChecking: lpc.TypeCheckingMode = "driver"): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true, typeChecking });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;
const INT_TO_STRING = "2322: Type 'int' is not assignable to type 'string'.";

describe.each([
    ["LDMud", "driver", LDMud], ["LDMud", "strict", LDMud],
    ["FluffOS", "driver", FluffOS], ["FluffOS", "strict", FluffOS],
] as [string, lpc.TypeCheckingMode, lpc.LanguageVariant][])("%s foreach over a mapping (%s)", (_name, mode, driver) => {
    // sources are written with `@` for the driver's separator
    const check = (source: string) => diagnosticsFor(source.replace("@", driver === FluffOS ? "in" : ":") + "\n", driver, mode);
    const ok = (source: string) => expect(check(source)).toEqual([]);

    it("gives declared key and value variables their own types, not swapped", () => {
        ok(`int f(string c) { foreach (int level, string name @ ([ 21: "wiz", 2000: "sage" ])) if (name == c) return level; return 0; }`);
    });

    it("accepts a key variable alone", () => {
        ok(`int f() { foreach (int level @ ([ 5: "a" ])) return level; return 0; }`);
    });

    it("accepts variables declared before the loop", () => {
        ok(`int f() { int level; string name; foreach (level, name @ ([ 5: "a" ])) return level; return 0; }`);
    });

    it("accepts a key variable alone, declared before the loop", () => {
        ok(`int f() { int level; foreach (level @ ([ 5: "a" ])) return level; return 0; }`);
    });

    it("narrows mixed variables declared before the loop by position", () => {
        ok(`void f() { mixed k, v; foreach (k, v @ ([ 5: "a" ])) { string s = v; int i = k; } }`);
        ok(`void f() { mixed k; foreach (k @ ([ 5: "a" ])) { int i = k; } }`);
    });

    it("keeps a declared variable's type in the body", () => {
        expect(check(`void f() { foreach (int k, mixed v @ ([ 5: "a" ])) { string s = k; } }`)).toEqual([INT_TO_STRING]);
    });

    it("checks each variable against its own position", () => {
        expect(check(`void f() { foreach (string k, string v @ ([ 5: "a" ])) ; }`)).toEqual([INT_TO_STRING]);
        expect(check(`void f() { string k, v; foreach (k, v @ ([ 5: "a" ])) ; }`)).toEqual([INT_TO_STRING]);
    });

    it("narrows a union variable to the type at its position", () => {
        const union = driver === FluffOS ? "int|string" : "<int|string>";
        ok(`string f() { foreach (int k, ${union} v @ ([ 5: "a" ])) { string s = v; return s; } return 0; }`);
    });

    it("takes the value's array type in a two-variable loop", () => {
        expect(check(`void f() { foreach (int k, string v @ ([ 5: ({ 1 }) ])) ; }`)).toEqual(["2322: Type 'int*' is not assignable to type 'string'."]);
    });

    it("leaves the variables of an untyped mapping as declared", () => {
        ok(`void f(mapping m) { foreach (string k, int v @ m) { string s = k; int i = v; } }`);
    });

    it("still requires something to assign to", () => {
        expect(check(`void f() { int val; foreach (1, val @ ([ "a": 1 ])) { } }`).map(d => d.slice(0, 4))).toEqual(["2487"]);
    });
});

it("accepts several values per key in LDMud", () => {
    expect(diagnosticsFor(`int f() { foreach (int level, string name, object who : ([ 5: "a"; 0 ])) return level; return 0; }\n`, LDMud)).toEqual([]);
});

describe("a parameter named new or this", () => {
    it.each(["new", "this"])("may be anywhere in LDMud (%s)", (name) => {
        expect(diagnosticsFor(`int f(string d, int ${name}) { return 1; }\n`, LDMud)).toEqual([]);
    });

    it("may be anywhere in FluffOS if it is `this`; `new` is reserved", () => {
        expect(diagnosticsFor(`int f(string d, int this) { return this; }\n`, FluffOS)).toEqual([]);
        expect(diagnosticsFor(`int f(string d, int new) { return 1; }\n`, FluffOS)).not.toEqual([]);
    });

    it.each([["LDMud", LDMud], ["FluffOS", FluffOS]])("counts a first parameter named `this` as an argument (%s)", (_name, driver) => {
        const f = `int f(int this, int b) { return this + b; }\n`;
        expect(diagnosticsFor(f + `int g() { return f(1, 2); }\n`, driver, "strict")).toEqual([]);
        expect(diagnosticsFor(f + `int g() { return f(1); }\n`, driver, "strict")).toEqual(["2554: Expected 2 arguments, but got 1."]);
    });
});
