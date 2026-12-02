import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * A cast before the target of an assignment casts the assignment: `(int)x = y` is `(int)(x = y)`.
 * Both grammars have `cast expr0` next to `lvalue L_ASSIGN expr0` (prolang.y; grammar.y), so
 * with an assignment operator ahead the cast's operand can only be the lvalue. FluffOS compiles
 * each case here. It was "';' expected" at the operator. (#500)
 */
const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;

function parse(source: string, driverType: lpc.LanguageVariant): lpc.SourceFile {
    return lpc.createSourceFile("/test.c", source, { languageVersion: lpc.ScriptTarget.LPC }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, driverType);
}

function diagnosticsFor(source: string, driverType: lpc.LanguageVariant): string[] {
    const { ls, abs } = createTestLanguageService({ "test.c": source }, { driverType, diagnostics: true });
    return allDiagnostics(ls, abs("test.c")).map(codeAndMessage);
}

/** The casts of a file: `(type) operand`, the operand in brackets if it is an assignment. */
function casts(file: lpc.SourceFile): string[] {
    const result: string[] = [];
    const visit = (node: lpc.Node): void => {
        if (node.kind === lpc.SyntaxKind.TypeAssertionExpression) {
            const cast = node as lpc.TypeAssertion;
            const operand = lpc.isParenthesizedExpression(cast.expression) && lpc.isBinaryExpression(cast.expression.expression) ? cast.expression.expression : cast.expression;
            const text = file.text.substring(lpc.skipTrivia(file.text, operand.pos), operand.end);
            result.push(`(${cast.type.getText(file)}) ${lpc.isBinaryExpression(operand) ? `[${text}]` : text}`);
        }
        lpc.forEachChild(node, visit);
    };
    visit(file);
    return result;
}

describe.each([
    ["LDMud", LDMud],
    ["FluffOS", FluffOS],
] as const)("a cast before the target of an assignment (%s)", (_, driverType) => {
    it("casts the assignment, whose right side is a whole expression", () => {
        const file = parse(`void f() { (int)x = 0; y = (int)x = 1 + 2; (int)a[1]->b += c ? 1 : 2; (string)s ||= t; if ((int)x = y) ; (int)x >>= 1; }`, driverType);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(casts(file)).toEqual(["(int) [x = 0]", "(int) [x = 1 + 2]", "(int) [a[1]->b += c ? 1 : 2]", "(string) [s ||= t]", "(int) [x = y]", "(int) [x >>= 1]"]);
    });

    it("leaves a cast that no assignment follows as it was", () => {
        const file = parse(`void f() { y = (int)x + 1; z = (int)x == 1; w = (int)x >= 1 || (int)x > 2; v = (string)a[0]->b; u = (int)x ? 1 : 2; foo((int)x, (int)y); }`, driverType);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(casts(file)).toEqual(["(int) x", "(int) x", "(int) x", "(int) x", "(string) a[0]->b", "(int) x", "(int) x", "(int) y"]);
    });

    it("is nested in another cast, and in a unary operator", () => {
        const file = parse(`void f() { (int)(string)x = "1"; y = !(int)x = 0; }`, driverType);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(casts(file)).toEqual([`(int) (string)x = "1"`, `(string) [x = "1"]`, "(int) [x = 0]"]);
    });

    it("is checked: the value is of the type of the cast, and the assignment is checked as any other", () => {
        const source = `void f() {\n  int x, y;\n  mixed z;\n  y = (int)x = 1 + 2;\n  (int)x += 3;\n  z = (string)z = "a" + "b";\n  if ((int)x = y) { }\n}\n`;
        expect(diagnosticsFor(source, driverType)).toEqual([]);
        expect(diagnosticsFor(`void f() {\n  mixed z;\n  int n = (string)z = "a";\n}\n`, driverType)).toEqual(["2322: Type 'string' is not assignable to type 'int'."]);
        expect(diagnosticsFor(`void f() {\n  int x;\n  mixed m = (mixed)x = "a";\n}\n`, driverType)).toEqual(["2322: Type 'string' is not assignable to type 'int'."]);
    });
});

describe("a cast before the target of an assignment (FluffOS)", () => {
    it("can be a cast to a class, before a member of an element", () => {
        const source = `class foo { int y; }\nvoid f() {\n  class foo *x = ({ new(class foo) });\n  int a;\n  (class foo)x[a]->y = 0;\n}\n`;
        expect(casts(parse(source, FluffOS))).toEqual(["(class foo) [x[a]->y = 0]"]);
        expect(parse(source, FluffOS).parseDiagnostics.map(d => d.messageText)).toEqual([]);
    });
});

describe("a cast before the target of an assignment (LDMud)", () => {
    it("can be a cast to a struct, and a declarative cast in a condition", () => {
        const source = `struct foo { int a; };\nstring g() { return "a"; }\nvoid f() {\n  struct foo x;\n  mixed s;\n  (struct foo)x = (<foo> 1);\n  if (({string})s = g()) { }\n}\n`;
        const file = parse(source, LDMud);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(casts(file)).toEqual(["(struct foo) [x = (<foo> 1)]", "(string) [s = g()]"]);
        expect(diagnosticsFor(source, LDMud)).toEqual([]);
    });
});
