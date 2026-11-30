import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * To the preprocessor a keyword is a name like any other, so `#define bytes string` defines a
 * macro and later uses of `bytes` expand to `string` until it is undefined (LDMud's
 * t-language/tl-pragma_no_bytes_type.c). It used to take only a non-reserved keyword.
 */
function diagnosticsFor(source: string, driverType: lpc.LanguageVariant): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

describe("a macro named after a keyword", () => {
    it("is defined, expanded and undefined (LDMud)", () => {
        expect(diagnosticsFor(`#define bytes string\nbytes f() { return "a"; }\n#undef bytes\nbytes g() { return "a"; }\n`, lpc.LanguageVariant.LDMud)).toEqual([
            "2322: Type 'string' is not assignable to type 'bytes'.",
        ]);
    });

    it.each([lpc.LanguageVariant.LDMud, lpc.LanguageVariant.FluffOS])("is a name in #ifdef (%s)", (driverType) => {
        expect(diagnosticsFor(`#define status int\nstatus h() { return "x"; }\n#ifdef status\nint ok;\n#else\nint ok = "no";\n#endif\n`, driverType)).toEqual([
            "2322: Type 'string' is not assignable to type 'int'.",
        ]);
    });
});

/**
 * Both drivers read a macro parameter as a plain word (GETALPHA in LDMud's lex.c and FluffOS's
 * lex.cc), so a keyword is a parameter name too. A keyword parameter used to come out with no
 * name, and expanding the macro crashed the server (#495).
 */
describe.each([lpc.LanguageVariant.LDMud, lpc.LanguageVariant.FluffOS])("a macro parameter named after a keyword (%s)", (driverType) => {
    it("is substituted where the macro is expanded", () => {
        expect(diagnosticsFor(`#define F_MAX_REMEMBERED(int, wis) ((((int) + (wis)) / 3) + 10)\nint test() { return F_MAX_REMEMBERED(10, 12); }\n`, driverType)).toEqual([]);
        expect(diagnosticsFor(`#define ID(string) (string)\nint test() { return ID(1); }\nstring bad() { return ID(1); }\n`, driverType)).toEqual([
            "2322: Type 'int' is not assignable to type 'string'.",
        ]);
    });

    it("can be any keyword, also one that is a modifier or a statement", () => {
        expect(diagnosticsFor(`#define PICK(private, varargs, return, object, mapping) ((private) ? (varargs) : (return) + (object) + (mapping))\nint test() { return PICK(1, 2, 3, 4, 5); }\n`, driverType)).toEqual([]);
    });

    it("can be `in`, which only names a parameter to the preprocessor", () => {
        // LDMud substitutes the parameters while it reads the #define (lex.c), and FluffOS looks a
        // word up as a macro before as a keyword, so the driver never sees `in` as a name here.
        expect(diagnosticsFor(`#define ID(in) (in)\nint test() { return ID(1); }\n`, driverType)).toEqual([]);
        expect(diagnosticsFor(`#define in 5\nint test() { return in; }\n`, driverType)).toEqual([]);
    });

    if (driverType === lpc.LanguageVariant.FluffOS) {
        it("is stringized with #", () => {
            expect(diagnosticsFor(`#define NAME(int) #int\nstring s() { return NAME(foo); }\nint bad() { return NAME(foo); }\n`, driverType)).toEqual([
                "2322: Type 'string' is not assignable to type 'int'.",
            ]);
        });
    }

    it("leaves the errors of a broken parameter list", () => {
        expect(diagnosticsFor(`#define F(a b) (a)\nint test() { return F(1); }\n`, driverType)).toEqual(["1005: ',' expected."]);
        expect(diagnosticsFor(`#define F(1) 1\nint test() { return F(1); }\n`, driverType).map(d => d.slice(0, 5))).toContain("1003:");
    });
});
