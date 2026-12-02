import * as lpc from "./_namespaces/lpc.js";
import { allDiagnostics, codeAndMessage, createTestLanguageService } from "./harness.js";

/**
 * A variable can be declared where it is first assigned: in the head of a `foreach`, next to
 * a variable that exists (`foreach (key, int val : m)`, both drivers), and in LDMud in a
 * condition (`if (int i = g())`; prolang.y, `expr_decl: local_name_lvalue L_ASSIGN expr0`).
 * Such a declaration had its type in no node, and started after it. In LDMud the type can
 * be a union in angle brackets, which was not read at all. (#500)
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

/** The declarations of a file with a type of their own, as `type name`, each with the text of its node. */
function typedDeclarations(file: lpc.SourceFile): string[] {
    const result: string[] = [];
    const visit = (node: lpc.Node): void => {
        if (lpc.isVariableDeclaration(node) && node.type) {
            const text = file.text.substring(lpc.skipTrivia(file.text, node.pos), node.end);
            result.push(`${node.type.getText(file)} ${node.name.getText(file)} in "${text}"`);
        }
        lpc.forEachChild(node, visit);
    };
    visit(file);
    return result;
}

describe.each([
    ["LDMud", LDMud, ":"],
    ["FluffOS", FluffOS, "in"],
] as const)("a variable declared in the head of a foreach (%s)", (_, driverType, separator) => {
    it("has its type, and starts with it, when it comes after a variable that exists", () => {
        const file = parse(`void f(mapping m) { mixed key; foreach (key, int val ${separator} m) { } }`, driverType);
        expect(file.parseDiagnostics).toEqual([]);
        expect(typedDeclarations(file)).toEqual([`int val in "int val"`]);
    });

    it("is still given the type of what is iterated over, as every variable of a foreach", () => {
        const source = `void f(mapping m) {\n  mixed key;\n  foreach (key, int val ${separator} m) {\n    mixed s = val;\n  }\n}\n`;
        expect(diagnosticsFor(source, driverType)).toEqual([]);
    });
});

describe("a variable declared in an expression (LDMud)", () => {
    it("has its type, and starts with it", () => {
        const file = parse(`int g() { return 1; }\nvoid f() { if (int i = g()) { } while (string* t = ({ "a" })) { } }`, LDMud);
        expect(file.parseDiagnostics).toEqual([]);
        expect(typedDeclarations(file)).toEqual([`int i in "int i = g()"`, `string* t in "string* t = ({ "a" })"`]);
    });

    it("is of its declared type, not of the type of what it is assigned", () => {
        const source = `mixed g() { return 1; }\nvoid f() {\n  if (int i = g()) {\n    string s = i;\n  }\n}\n`;
        expect(diagnosticsFor(source, LDMud)).toEqual(["2322: Type 'int' is not assignable to type 'string'."]);
        expect(diagnosticsFor(source.replace("string s", "int s"), LDMud)).toEqual([]);
    });
});

describe("a union type of a variable declared in an expression (LDMud)", () => {
    it("is read in the head of a foreach", () => {
        const file = parse(`void f(mixed *arr, mapping m) {\n  mixed key;\n  foreach (<int|string>* x : arr) { }\n  foreach (<int|string> y, <object|lwobject>** z : m) { }\n  foreach (key, <int|string> val : m) { }\n  foreach (int a, < <int|string>* | symbol > w : m) { }\n}`, LDMud);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(typedDeclarations(file)).toEqual([
            `<int|string>* x in "<int|string>* x"`,
            `int|string y in "<int|string> y"`,
            `<object|lwobject>** z in "<object|lwobject>** z"`,
            `int|string val in "<int|string> val"`,
            `int a in "int a"`,
            `<int|string>* | symbol w in "< <int|string>* | symbol > w"`,
        ]);
    });

    it("is read in a condition", () => {
        const file = parse(`mixed g() { return 1; }\nvoid f() { if (<int|string> v = g()) { } }`, LDMud);
        expect(file.parseDiagnostics.map(d => d.messageText)).toEqual([]);
        expect(typedDeclarations(file)).toEqual([`int|string v in "<int|string> v = g()"`]);
    });

    it("is the type of the variable", () => {
        const source = `mixed g() { return 1; }\nvoid f() {\n  if (<int|string> v = g()) {\n    object o = v;\n  }\n}\n`;
        expect(diagnosticsFor(source, LDMud)).toEqual([expect.stringContaining("2322: Type 'string | int' is not assignable to type 'object'.")]);
        expect(diagnosticsFor(source.replace("object o", "mixed o"), LDMud)).toEqual([]);
    });

    it("is not what a < that counts from the end of an array starts", () => {
        const source = `int n = 1;\nint *a = ({ 1, 2, 3 });\nint f() { return a[<1] + a[<n] + sizeof(a[<n..<1]) + sizeof(a[1..<n]); }\nint g(int x) { return x < n ? 1 : 0; }\n`;
        expect(diagnosticsFor(source, LDMud)).toEqual([]);
    });

    it("is no syntax of FluffOS, which has no union types", () => {
        const file = parse(`void f(mixed *arr) { foreach (<int|string> x in arr) { } }`, FluffOS);
        expect(file.parseDiagnostics.length).toBeGreaterThan(0);
    });
});
