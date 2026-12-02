import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * Neither driver has a word `undefined` (LDMud lex.c reswords, FluffOS lexer_utils.cc
 * reswords[]), so in code it is a name like any other: FluffOS compiles each case here. It is
 * a type only in a doc comment. (#500)
 */
function diagnosticsFor(source: string, driverType: lpc.LanguageVariant): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

describe.each([
    ["LDMud", lpc.LanguageVariant.LDMud],
    ["FluffOS", lpc.LanguageVariant.FluffOS],
] as const)("undefined as a name (%s)", (_, driverType) => {
    it("names a variable, also one that is initialized or is not the first of its list", () => {
        expect(diagnosticsFor(`int undefined = 1;\nint a, undefined2, *b;\nvoid f() { int undefined; int c = 2, d; undefined = c + d; }\nint g() { return undefined; }\n`, driverType)).toEqual([]);
    });

    it("names a parameter and a function", () => {
        expect(diagnosticsFor(`int f(int undefined) { return undefined + 1; }\nint undefined() { return f(1); }\n`, driverType)).toEqual([]);
    });

    it("is still a type in a doc comment", () => {
        const source = `/**\n * @returns {undefined}\n */\nmixed f(mixed x) { return x; }\n`;
        const file = lpc.createSourceFile("/test.c", source, { languageVersion: lpc.ScriptTarget.LPC }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, driverType);
        expect(file.parseDiagnostics).toEqual([]);
        const tag = (file.statements[0] as lpc.FunctionDeclaration).jsDoc![0].tags![0] as lpc.JSDocReturnTag;
        expect(tag.typeExpression!.type.kind).toBe(lpc.SyntaxKind.UndefinedKeyword);
    });
});
