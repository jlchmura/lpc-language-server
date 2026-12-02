import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * A star belongs to the one name after it, and LDMud takes any number of them on every name
 * of a list: `name_list ',' optional_stars L_IDENTIFIER`, and the same for local variables and
 * struct members (prolang.y). Only the first name of a list could have more than one: `string
 * a, **b;` was "Variable declaration expected". (#500)
 *
 * (FluffOS has one star at most, `optional_star` in grammar.y. That it is not reported here is
 * not new: `string **a;` was accepted for it before.)
 */
function parse(source: string, driverType: lpc.LanguageVariant): lpc.SourceFile {
    return lpc.createSourceFile("/test.c", source, { languageVersion: lpc.ScriptTarget.LPC }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, driverType);
}

/** The type of a declared name, as it is written: `string**`. */
function writtenType(type: lpc.TypeNode | undefined): string {
    return !type ? "" : lpc.isArrayTypeNode(type) ? writtenType(type.elementType) + "*" : lpc.tokenToString(type.kind) ?? lpc.Debug.formatSyntaxKind(type.kind);
}

describe.each([
    ["LDMud", lpc.LanguageVariant.LDMud],
    ["FluffOS", lpc.LanguageVariant.FluffOS],
] as const)("the stars of the names of a list (%s)", (_, driverType) => {
    const declaredTypes = (source: string) => {
        const file = parse(source, driverType);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        const statement = file.statements[0] as lpc.VariableStatement;
        // (a name without stars has the type of the declaration, unless that has stars of its own)
        return statement.declarationList.declarations.map(d => `${writtenType(d.type ?? statement.type)} ${d.name.getText(file)}`);
    };

    it("are those of that name only", () => {
        expect(declaredTypes(`string a, *b, c;`)).toEqual(["string a", "string* b", "string c"]);
        expect(declaredTypes(`string *a, b, *c;`)).toEqual(["string* a", "string b", "string* c"]);
    });

    it("can be more than one, on any name", () => {
        expect(declaredTypes(`string a, **b;`)).toEqual(["string a", "string** b"]);
        expect(declaredTypes(`string **a, b, ***c, * *d, *e;`)).toEqual(["string** a", "string b", "string*** c", "string** d", "string* e"]);
        expect(declaredTypes(`int a = 1, **b = ({ ({ 2 }) }), c;`)).toEqual(["int a", "int** b", "int c"]);
    });

    it("can be more than one on a local variable and on a parameter", () => {
        expect(parse(`void f(string **a, int * *b) { string x, **y, * *z; }`, driverType).parseDiagnostics).toEqual([]);
    });
});

describe("the stars of the members of a struct (LDMud)", () => {
    it("can be more than one, on any name", () => {
        const file = parse(`struct s {\n  int a, **b, c, *d;\n  string **e, f;\n};\n`, lpc.LanguageVariant.LDMud);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        const members = ((file.statements[0] as lpc.StructDeclaration).type as lpc.TypeLiteralNode).members as readonly lpc.TypeElement[] as lpc.PropertySignature[];
        expect(members.map(m => `${writtenType(m.type)} ${m.name.getText(file)}`)).toEqual(["int a", "int** b", "int c", "int* d", "string** e", "string f"]);
    });

    it("give each variable and member its own type", () => {
        const source = `struct s { int a, **b; };\nstring x, **y;\nvoid f() {\n  struct s v = (<s>);\n  int n = v.a;\n  int **m = v.b;\n  string t = x;\n  string **u = y;\n  y = ({ ({ x }) });\n}\n`;
        const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType: lpc.LanguageVariant.LDMud, diagnostics: true });
        expect(allDiagnostics(ls, abs("test.c")).map(codeAndMessage)).toEqual([]);
    });
});
