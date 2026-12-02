import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * A list of variables that starts with a star has no type to put the stars of its names on:
 * `*a, b;`. FluffOS compiles it (`type` is `type_modifier_list opt_basic_type` in grammar.y),
 * unless `#pragma strict_types` is on. The parser threw on it, from cloning a type that is not
 * there for the second name. (#500)
 */
function diagnosticsFor(source: string, driverType: lpc.LanguageVariant): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

describe.each([
    ["LDMud", lpc.LanguageVariant.LDMud],
    ["FluffOS", lpc.LanguageVariant.FluffOS],
] as const)("a list of variables without a type (%s)", (_, driverType) => {
    it.each([`*a, b;`, `*a, *b, c;`, `*a = ({ 1 }), b = 2, *c;`, `private *a, b;`])("is parsed: %s", source => {
        const file = lpc.createSourceFile("/test.c", source, { languageVersion: lpc.ScriptTarget.LPC }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, driverType);
        expect(file.parseDiagnostics).toEqual([]);
        const statement = file.statements[0] as lpc.VariableStatement;
        expect(statement.kind).toBe(lpc.SyntaxKind.VariableStatement);
        expect(statement.declarationList.declarations.map(d => d.name.getText(file))).toEqual(source.match(/\b[abc]\b/g));
    });

    it("can be checked", () => {
        expect(() => diagnosticsFor(`*a, b;\nvoid f() { a = ({ b }); }\n`, driverType)).not.toThrow();
    });
});

describe("a list of variables without a type (FluffOS)", () => {
    it("is no error by itself, as the driver compiles it", () => {
        // (the driver then knows no type for the variables: `b = 1` is a "Bad assignment ( unknown vs int )")
        expect(diagnosticsFor(`*a, b;\n`, lpc.LanguageVariant.FluffOS)).toEqual([]);
    });
});
