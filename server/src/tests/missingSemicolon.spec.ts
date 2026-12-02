import * as lpc from "./_namespaces/lpc.js";
import { createTestLanguageService, LIB_ROOT } from "./harness.js";

/**
 * A statement that ends at a line break, a `}` or the end of the file with no semicolon is an
 * error (#502). The parser, which is modelled on TypeScript's, took any of the three for one,
 * as JavaScript does. Neither driver has a rule without the semicolon (prolang.y; grammar.y).
 *
 * The tree stays the one it was: the statement ends there, and only the error is new.
 *
 * A macro may be a whole statement with its semicolon. That shows where macros are expanded.
 * It does not where a macro can't be known: in a file one of whose includes was not read, and
 * where directives are preserved for the formatter. Nothing is reported there.
 */

const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;
const variants: [string, lpc.LanguageVariant][] = [["LDMud", LDMud], ["FluffOS", FluffOS]];

const MISSING = "';' expected.";

function parse(text: string, variant: lpc.LanguageVariant, preserveDirectives?: lpc.PreserveDirectivesOptions): lpc.SourceFile {
    const options: lpc.CreateSourceFileOptions = { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseNone, preserveDirectives };
    return lpc.createSourceFile("/test.c", text, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
}

/** Each error with the text before it on its line: a missing semicolon is reported after the statement's last token. */
function errors(file: lpc.SourceFile): string[] {
    return file.parseDiagnostics.map(d => {
        const lineStart = file.text.lastIndexOf("\n", d.start! - 1) + 1;
        return `${lpc.flattenDiagnosticMessageText(d.messageText, "\n")} after ${JSON.stringify(file.text.substring(lineStart, d.start).trim())}`;
    });
}

/** The parse errors a language service reports for `lib/test.c`, whose includes it reads. */
function serviceErrors(files: Record<string, string>, driverType: lpc.LanguageVariant): string[] {
    const { ls, abs } = createTestLanguageService(files, { driverType, diagnostics: true, rootDir: LIB_ROOT });
    return ls.getSyntacticDiagnostics(abs("lib/test.c")).map(d => lpc.flattenDiagnosticMessageText(d.messageText, "\n"));
}

describe.each(variants)("a statement with no semicolon (%s)", (_, variant) => {
    it.each([
        ["an expression before a line break", "void f() {\n  foo()\n  bar();\n}\n", "foo()"],
        ["an expression before a }", "void f() {\n  foo() }\n", "foo()"],
        ["an expression that ends a file", "void f() { }\nint x = 1", "int x = 1"],
        ["a variable before a line break", "int a = 1\nint b;\n", "int a = 1"],
        ["a variable with no value", "private int a\nint b;\n", "private int a"],
        ["a local variable", "void f() {\n  int a = 1\n  a++;\n}\n", "int a = 1"],
        ["a return", "int f() {\n  return 1\n}\n", "return 1"],
        ["a break", "void f() { while (1) {\n  break\n} }\n", "break"],
        ["a continue", "void f() { while (1) {\n  continue\n} }\n", "continue"],
        ["an inherit", "inherit \"/std/room\"\nint x;\n", "inherit \"/std/room\""],
        ["a prototype", "int f()\nint g() { return 1; }\n", "int f()"],
        ["a do loop", "void f() {\n  do { foo(); } while (x)\n  bar();\n}\n", "do { foo(); } while (x)"],
        ["the statement of an if", "void f() {\n  if (x)\n    foo()\n  bar();\n}\n", "foo()"],
        ["the statement of a case", "void f() { switch (x) {\n  case 1:\n    foo()\n    break;\n} }\n", "foo()"],
    ])("is an error: %s", (_, text, before) => {
        expect(errors(parse(text, variant))).toEqual([`${MISSING} after ${JSON.stringify(before)}`]);
    });

    it("is one error for each such statement", () => {
        expect(errors(parse("void f() {\n  foo()\n  bar()\n  baz();\n}\n", variant))).toEqual([`${MISSING} after "foo()"`, `${MISSING} after "bar()"`]);
    });

    it("leaves the tree as it was: the statement ends there", () => {
        const file = parse("void f() {\n  foo()\n  bar();\n}\nint a = 1\nint b;\n", variant);
        expect(file.statements.map(s => lpc.Debug.formatSyntaxKind(s.kind))).toEqual(["FunctionDeclaration", "VariableStatement", "VariableStatement"]);
        expect((file.statements[0] as lpc.FunctionDeclaration).body!.statements.map(s => s.getText(file))).toEqual(["foo()", "bar()"]);
    });

    it.each([
        ["a statement over several lines", "void f() {\n  foo(1,\n    2)\n    ->bar()\n    ;\n  return\n    1 +\n    2;\n}\n"],
        ["the statements of an if and its else", "void f() {\n  if (x)\n    foo();\n  else\n    bar();\n}\n"],
        ["loops", "void f() {\n  while (x)\n    x--;\n  for (;;)\n    break;\n  do\n    x++;\n  while (x);\n}\n"],
        ["a function after its prototype", "int f();\nint f()\n{\n  return 1;\n}\n"],
        ["a function with no type", "f(x)\n{\n  return 1;\n}\n"],
        ["a block and an empty statement", "void f() {\n  { foo(); }\n  ;\n}\n"],
        ["a closure with a body", "void f() {\n  closure c = function int (int a) { return a; };\n}\n"],
    ])("is none where the semicolon is there, or none is needed: %s", (_, text) => {
        expect(errors(parse(text, variant)).filter(e => e.startsWith(MISSING))).toEqual([]);
    });

    it("is not reported a second time for a statement with an error", () => {
        expect(errors(parse("void f() {\n  int a = \n}\n", variant))).toHaveLength(1);
        expect(errors(parse("string s = \"abc\nint x;\n", variant)).filter(e => e.startsWith(MISSING))).toEqual([]);
    });

    it("is still told on one line, at the next statement", () => {
        expect(errors(parse("void f() { foo() bar(); }\n", variant))).toHaveLength(1);
    });

    it.each([
        ["a statement", "#define FOO foo();\nvoid f() {\n  FOO\n  bar();\n}\n"],
        ["a block", "#define FOO { foo(); }\nvoid f() {\n  FOO\n  bar();\n}\n"],
        ["a function", "#define FUN(name) int name() { return 1; }\nFUN(a)\nFUN(b)\n"],
        ["nothing", "#define DEBUG(x)\nvoid f() {\n  DEBUG(\"here\")\n  bar();\n}\n"],
    ])("is none after a macro that is %s", (_, text) => {
        expect(errors(parse(text, variant))).toEqual([]);
    });

    it("is an error after a macro that has no semicolon", () => {
        expect(errors(parse("#define FOO foo()\nvoid f() {\n  FOO\n  bar();\n}\n", variant))).toEqual([`${MISSING} after "FOO"`]);
    });

    it("is reported in a file whose includes were read", () => {
        const files = { "lib/test.c": "#include \"/sys/stmt.h\"\nvoid f() {\n  FOO\n  foo()\n  foo();\n}\nvoid foo() { }\n", "lib/sys/stmt.h": "#define FOO foo();\n" };
        expect(serviceErrors(files, variant)).toEqual([MISSING]);
    });

    it("is not reported in a file with an include that was not read: a name may be a macro of it", () => {
        const files = { "lib/test.c": "#include \"/sys/not_there.h\"\nvoid f() {\n  FOO\n  foo()\n  foo();\n}\nvoid foo() { }\n" };
        expect(serviceErrors(files, variant)).toEqual([]);
        expect(errors(parse(files["lib/test.c"], variant))).toEqual([]);
    });

    it("is not reported where directives are preserved, and macros are not expanded", () => {
        const text = "void f() {\n  FOO\n  foo()\n  do { } while (x)\n  bar();\n}\nint a = 1\n";
        expect(errors(parse(text, variant, {}))).toEqual([]);
        expect(errors(parse(text, variant)).length).toBeGreaterThan(0);
    });
});

describe("the semicolon after a struct or a class", () => {
    it("is needed after a struct in LDMud", () => {
        expect(errors(parse("struct s { int a; }\nint x;\n", LDMud))).toEqual([`${MISSING} after "struct s { int a; }"`]);
        expect(errors(parse("struct s { int a; };\nint x;\n", LDMud))).toEqual([]);
    });

    it("is not after a class in FluffOS, which takes one", () => {
        expect(errors(parse("class c { int a; }\nclass d { int b; };\nint x;\n", FluffOS))).toEqual([]);
        expect(errors(parse("class c { int a; } class d { int b; }\n", FluffOS))).toEqual([]);
    });
});

describe("the value of an LDMud inline closure", () => {
    it("is its last expression, which has no semicolon", () => {
        expect(errors(parse("void f() {\n  closure c = (: foo(); $1 + 1 :);\n}\n", LDMud))).toEqual([]);
    });
});

describe("text after the name of a directive that takes none", () => {
    it.each(variants)("is part of the directive, and no statement (%s)", (_, variant) => {
        const file = parse("#undef MAX 30\nint x;\n", variant);
        expect(errors(file)).toEqual(["Expected newline after directive. after \"#undef MAX\""]);
        expect(file.statements.map(s => lpc.Debug.formatSyntaxKind(s.kind))).toEqual(["UndefDirective", "VariableStatement"]);
    });
});
