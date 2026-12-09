import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * Macros LDMud defines in every program (lex.c, init_lexer): __MASTER_OBJECT__ is the master's
 * name, __FUNCTION__ the name of the function being compiled, __VERSION__ the driver version.
 * Comparing one with a string it can't equal puts its expansion in the error message.
 */
function diagnosticsFor(source: string, options?: Partial<lpc.CompilerOptions>, driverType = lpc.LanguageVariant.LDMud, files: Record<string, string> = {}): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source, ...files }, { driverType, diagnostics: true, ...options });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

const noOverlap = (value: string) => `2367: This comparison appears to be unintentional because the types '"${value}"' and '"x"' have no overlap.`;

describe("LDMud predefined macros", () => {
    it("defines __MASTER_OBJECT__ from libFiles.master, without the .c", () => {
        expect(diagnosticsFor(`int m = __MASTER_OBJECT__ == "x";`)).toEqual([noOverlap("/obj/master")]);
        expect(diagnosticsFor(`int m = __MASTER_OBJECT__ == "x";`, { masterFile: "/secure/master.c" })).toEqual([noOverlap("/secure/master")]);
    });

    it("lets a call_other go to __MASTER_OBJECT__", () => {
        const master = { "obj/master.c": "int check_test() { return 1; }" };
        expect(diagnosticsFor(`int f() { string s = __MASTER_OBJECT__ ".gc.log"; return __MASTER_OBJECT__->check_test(); }`, undefined, undefined, master)).toEqual([]);
        expect(diagnosticsFor(`void f() { __MASTER_OBJECT__->no_such_fn(); }`, undefined, undefined, master)).toEqual([
            `2339: Property 'no_such_fn' does not exist on type 'object "/obj/master"'.`,
        ]);
    });

    it("lets a config define override __MASTER_OBJECT__", () => {
        expect(diagnosticsFor(`int m = __MASTER_OBJECT__ == "x";`, { configDefines: { __MASTER_OBJECT__: `"/sys/master"` } })).toEqual([noOverlap("/sys/master")]);
    });

    it("expands __FUNCTION__ to the enclosing function's name, also inside a closure", () => {
        const source = `int test() {
    int a = __FUNCTION__ == "test";
    int b = funcall(function() { return __FUNCTION__ == "test"; });
    int c = funcall((: __FUNCTION__ == "test" :));
    return a && b && c;
}
int other() { return __FUNCTION__ == "x"; }`;
        expect(diagnosticsFor(source)).toEqual([noOverlap("other")]);
    });

    it("does not define __FUNCTION__ outside a function", () => {
        expect(diagnosticsFor(`string s = __FUNCTION__;`)).toEqual([`2304: Cannot find name '__FUNCTION__'.`]);
    });

    it("keeps a program's own #define __FUNCTION__", () => {
        expect(diagnosticsFor(`#define __FUNCTION__ 42\nint f() { return __FUNCTION__; }`)).toEqual([]);
    });

    it("defines COMPAT_FLAG and __COMPAT_MODE__ only in compat mode, which drops the master's leading slash", () => {
        const source = `#ifdef COMPAT_FLAG
int a = "compat";
#endif
#if defined(__COMPAT_MODE__)
int b = "compat";
#endif
int m = __MASTER_OBJECT__ == "x";
`;
        expect(diagnosticsFor(source)).toEqual([noOverlap("/obj/master")]);
        expect(diagnosticsFor(source, { driverCompatMode: true })).toEqual([
            "2322: Type 'string' is not assignable to type 'int'.",
            "2322: Type 'string' is not assignable to type 'int'.",
            noOverlap("obj/master"),
        ]);
    });

    it("defines __VERSION__ as a string", () => {
        expect(diagnosticsFor(`string version() { return __VERSION__; }`)).toEqual([]);
    });

    it("defines __VERSION__ and its parts as LDMud 3.6.8", () => {
        expect(diagnosticsFor(`int v = __VERSION__ == "x";`)).toEqual([noOverlap("3.6.8")]);
        expect(diagnosticsFor(`#if __VERSION_MAJOR__ != 3 || __VERSION_MINOR__ != 6 || __VERSION_MICRO__ != 8 || __VERSION_PATCH__ != 0\nint wrong = "version";\n#endif`)).toEqual([]);
    });

    it("defines __CATCH_EVAL_COST__, used in catch()'s reserve modifier", () => {
        expect(diagnosticsFor(`int f() { int ok; catch(ok = 1; reserve 4 * __CATCH_EVAL_COST__); return ok && __CATCH_EVAL_COST__ > 0; }`)).toEqual([]);
    });

    it("defines the 3.6.8 feature macros __JSON__, __PYTHON__ and __EVAL_COST_TRACE__", () => {
        expect(diagnosticsFor(`#if !defined(__JSON__) || !defined(__PYTHON__) || !defined(__EVAL_COST_TRACE__)\nint missing = "macro";\n#endif`)).toEqual([]);
    });

    it("does not define __DRIVER_LOG__ or __ALISTS__, which LDMud 3.6.8 never defines", () => {
        expect(diagnosticsFor(`#if defined(__DRIVER_LOG__) || defined(__ALISTS__)\nint stale = "macro";\n#endif`)).toEqual([]);
    });
});

describe("FluffOS has no __MASTER_OBJECT__ or __FUNCTION__", () => {
    it("reports both as unknown names", () => {
        expect(diagnosticsFor(`void f() { string m = __MASTER_OBJECT__; string n = __FUNCTION__; }`, undefined, lpc.LanguageVariant.FluffOS)).toEqual([
            "2304: Cannot find name '__MASTER_OBJECT__'.",
            "2304: Cannot find name '__FUNCTION__'.",
        ]);
    });
});
