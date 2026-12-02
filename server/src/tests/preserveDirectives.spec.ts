import * as lpc from "./_namespaces/lpc.js";

/**
 * `CreateSourceFileOptions.preserveDirectives` (#500): a parse for a tool that prints the file
 * again. A directive is trivia, like a comment, and nothing is evaluated, expanded or included.
 */

const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;

function parse(text: string, preserveDirectives: lpc.PreserveDirectivesOptions = {}, variant = LDMud): lpc.SourceFile {
    const options: lpc.CreateSourceFileOptions = { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseNone, preserveDirectives };
    return lpc.createSourceFile("/test.c", text, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
}

/** A parse as the language server does it, which acts on the directives. */
function parseCompiled(text: string, variant = LDMud): lpc.SourceFile {
    const options: lpc.CreateSourceFileOptions = { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseNone };
    return lpc.createSourceFile("/test.c", text, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
}

const errors = (file: lpc.SourceFile) => file.parseDiagnostics.map(d => lpc.flattenDiagnosticMessageText(d.messageText, "\n"));
const directives = (file: lpc.SourceFile) => file.preservedDirectives!.map(d => file.text.substring(d.pos, d.end));
const skipped = (file: lpc.SourceFile) => (file.inactiveCodeRanges ?? []).map(r => file.text.substring(r.pos, r.end));

/** The kind and the range of every node, from its first token. The text printed is that of `text`. */
function shape(file: lpc.SourceFile, text = file.text): string[] {
    const result: string[] = [];
    const visit = (node: lpc.Node): void => {
        const start = Math.min(lpc.skipTrivia(file.text, node.pos), node.end);
        result.push(`${lpc.Debug.formatSyntaxKind(node.kind)} ${JSON.stringify(text.substring(start, node.end))}`);
        lpc.forEachChild(node, visit);
    };
    lpc.forEachChild(file, visit);
    return result;
}

/** The text with its directives, and the branches that were not parsed, made white space. */
function blank(file: lpc.SourceFile): string {
    let text = file.text;
    for (const range of [...file.preservedDirectives!, ...file.inactiveCodeRanges!]) {
        text = text.substring(0, range.pos) + text.substring(range.pos, range.end).replace(/[^\r\n]/g, " ") + text.substring(range.end);
    }
    return text;
}

/**
 * Parses with the directives preserved, and checks that the tree is the one of the same text
 * without them, node for node: that is what it means for a directive to be trivia.
 */
function parseAsTrivia(text: string, preserveDirectives: lpc.PreserveDirectivesOptions = {}, variant = LDMud): lpc.SourceFile {
    const file = parse(text, preserveDirectives, variant);
    const expected = parseCompiled(blank(file), variant);
    expect(shape(file)).toEqual(shape(expected, text));
    expect(errors(file)).toEqual(errors(expected));
    return file;
}

describe("a directive is trivia when directives are preserved", () => {
    it.each([
        ["an argument list", `void f() { foo(a,\n#ifdef A\n  b,\n#else\n  c,\n#endif\n  d); }`],
        ["an argument list, before the first and after the last argument", `void f() { foo(\n#ifdef A\n  a\n#endif\n); }`],
        ["an array literal", `mixed *a = ({ 1,\n#ifdef A\n 2, 3,\n#else\n 4,\n#endif\n 5 });`],
        ["a mapping literal", `mapping m = ([\n "a": 1,\n#ifdef A\n "b": 2,\n#endif\n "c": 3; 4,\n]);`],
        ["a parameter list", `void f(int a,\n#ifdef A\n  string b,\n#endif\n  object c) { }`],
        ["a list of variables", `int a,\n#ifdef A\n  b = 2,\n#endif\n  c;`],
        ["a list of local variables", `void f() { int a,\n#ifdef A\n  b = 2,\n#endif\n  c; }`],
        ["the members of a struct", `struct s {\n  int a;\n#ifdef A\n  string b;\n#endif\n  object c;\n};`],
        ["a list of statements", `void f() {\n  foo();\n#ifdef A\n  bar();\n#else\n  baz();\n#endif\n#ifdef B\n#endif\n}`],
        ["a list of declarations", `#ifndef FOO_H\n#define FOO_H\ninherit "/std/room";\n#include <config.h>\n#pragma strict_types\nint x;\n#endif /* FOO_H */\n`],
        ["the clauses of a switch", `void f(int x) { switch (x) {\n#ifdef A\n  case 1:\n    foo();\n    break;\n#endif\n  case 2:\n#ifdef B\n    bar();\n#endif\n  default:\n    break;\n} }`],
        ["a closure's arguments", `void f() { funcall(#'foo,\n#ifdef A\n  1,\n#endif\n  2); }`],
    ])("in %s", (_, text) => {
        expect(errors(parseAsTrivia(text))).toEqual([]);
    });

    it("in the members of a FluffOS class", () => {
        expect(errors(parseAsTrivia(`class c {\n  int a;\n#ifdef A\n  string b;\n#endif\n}`, {}, FluffOS))).toEqual([]);
    });

    it("inside an expression", () => {
        const file = parseAsTrivia(`void f() {\n  if (a\n#ifdef A\n      && b\n#endif\n      ) c();\n  x = a\n#ifdef A\n   + b\n#else\n   + c\n#endif\n   ;\n  s = "one" +\n#ifdef MSG\n    "two";\n#else\n    "";\n#endif\n}`);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual(["#ifdef A", "#endif", "#ifdef A", "#else", "#endif", "#ifdef MSG", "#else", "#endif"]);
    });

    it("between the modifiers and the type of a declaration", () => {
        const file = parseAsTrivia(`private\n#ifdef A\nnosave\n#endif\nint x;\npublic\n#include "defs.h"\nvarargs\n#define D\nint f(int a) { return a; }`);
        expect(errors(file)).toEqual([]);
        const [variable, func] = file.statements;
        expect((variable as lpc.VariableStatement).modifiers!.map(m => lpc.Debug.formatSyntaxKind(m.kind))).toEqual(["PrivateKeyword", "NoSaveKeyword"]);
        expect((func as lpc.FunctionDeclaration).modifiers!.map(m => lpc.Debug.formatSyntaxKind(m.kind))).toEqual(["PublicKeyword", "VarArgsKeyword"]);
    });

    it("around else", () => {
        const file = parseAsTrivia(`void f() {\n  if (a) { b(); }\n#ifdef A\n  else if (c) { d(); }\n#endif\n  else e();\n  if (a) b();\n#ifdef A\n  else\n#endif\n  { c(); }\n}`);
        expect(errors(file)).toEqual([]);
        const [first, second] = (file.statements[0] as lpc.FunctionDeclaration).body!.statements as readonly lpc.Statement[] as lpc.IfStatement[];
        expect(lpc.isIfStatement(first.elseStatement!) && !!first.elseStatement.elseStatement).toBe(true);
        expect(second.elseStatement!.kind).toBe(lpc.SyntaxKind.Block);
    });

    it("nested in another", () => {
        const file = parseAsTrivia(`#ifdef A\n# ifdef B\nint x = 1;\n# else\nint x = 2;\n# endif\n#else\n# if defined(C) && D > 2\nint x = 3;\n# endif\n#endif\n`);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual(["#ifdef A", "# ifdef B", "# else", "# endif", "#else", "# if defined(C) && D > 2", "# endif", "#endif"]);
        expect(file.statements.length).toBe(3);
    });

    it("when it is not matched", () => {
        for (const text of [`#ifdef A\nint x = 1;\n`, `int x = 1;\n#endif\n`, `#else\nint x = 1;\n#elif B\n`, `void f() {\n#endif\n#endif\n  foo();\n#if A\n}\n`]) {
            expect(errors(parseAsTrivia(text))).toEqual([]);
        }
    });

    it("when it is indented, or has space after the #", () => {
        const file = parseAsTrivia(`void f() {\n  #ifdef A\n\tfoo();\n \t # else\n  bar();\n  #  endif\n    #define X  1\n}`);
        expect(errors(file)).toEqual([]);
        expect(file.preservedDirectives!.map(d => d.name)).toEqual(["ifdef", "else", "endif", "define"]);
        expect(directives(file)).toEqual(["#ifdef A", "# else", "#  endif", "#define X  1"]);
    });

    it("and a node ends with its last token, not with a directive after it", () => {
        const text = `void f() { foo(a\n#ifdef A\n#endif\n); }\nint x\n#define D\n;`;
        const file = parseAsTrivia(text);
        const call = ((file.statements[0] as lpc.FunctionDeclaration).body!.statements[0] as lpc.ExpressionStatement).expression as lpc.CallExpression;
        expect(text.substring(call.arguments[0].pos, call.arguments[0].end)).toBe("a");
        const declaration = (file.statements[1] as lpc.VariableStatement).declarationList.declarations[0];
        expect(text.substring(declaration.pos, declaration.end).trim()).toBe("x");
    });

    it("and starts no node: the tree is that of the text without it", () => {
        const file = parse(`#define A 1\n#undef A\n#pragma strict_types\n#include "foo.h"\n#if 1\n#elif 2\n#else\n#endif\n#echo hello\n#line 5\n#whatever this is\nint x;\n`);
        expect(errors(file)).toEqual([]);
        expect(file.statements.map(s => lpc.Debug.formatSyntaxKind(s.kind))).toEqual(["VariableStatement"]);
        expect(file.preservedDirectives!.map(d => d.name)).toEqual(["define", "undef", "pragma", "include", "if", "elif", "else", "endif", "echo", "line", "whatever"]);
    });
});

describe("what is a directive when directives are preserved", () => {
    it("has the range of its logical line, and the text after its name as its argument", () => {
        const text = [
            `#define   FOO`,
            `#define BAR     1+2   // three`,
            `# define PATH "/std/" "room"   `,
            `#define FLAGS (A|B)\t/* both */`,
            `#define STR "it's // not a comment"`,
            `#define CHECK(x)  do { \\`,
            `  if(!(x)) return 0; \\`,
            `   } while(0)`,
            `#include <sys/config.h>`,
            `#endif`,
            ``,
        ].join("\n");
        const file = parse(text);
        expect(directives(file)).toEqual([
            `#define   FOO`,
            `#define BAR     1+2   // three`,
            `# define PATH "/std/" "room"`,
            `#define FLAGS (A|B)\t/* both */`,
            `#define STR "it's // not a comment"`,
            `#define CHECK(x)  do { \\\n  if(!(x)) return 0; \\\n   } while(0)`,
            `#include <sys/config.h>`,
            `#endif`,
        ]);
        expect(file.preservedDirectives!.map(d => text.substring(d.argument.pos, d.argument.end))).toEqual([
            `   FOO`,
            ` BAR     1+2   // three`,
            ` PATH "/std/" "room"`,
            ` FLAGS (A|B)\t/* both */`,
            ` STR "it's // not a comment"`,
            ` CHECK(x)  do { \\\n  if(!(x)) return 0; \\\n   } while(0)`,
            ` <sys/config.h>`,
            ``,
        ]);
        expect(errors(file)).toEqual([]);
    });

    it("ends before a block comment that goes on after its line, unless more of it follows", () => {
        const file = parse(`#define A 1 /* one\n   and more */\n#define B 2 /* two\n   and more */ + 3\n#define C /* unclosed\nint x;\n`);
        expect(directives(file)).toEqual(["#define A 1", "#define B 2 /* two\n   and more */ + 3", "#define C /* unclosed"]);
    });

    it("keeps the text of a directive the preprocessor does not read as it is", () => {
        const file = parse(`#pragma   strict_types,save_types\n#echo  don't "touch   this\n#echo /* no\nint x; /* comment */\n`);
        expect(directives(file)).toEqual([`#pragma   strict_types,save_types`, `#echo  don't "touch   this`, `#echo /* no`]);
        expect(errors(file)).toEqual([]);
    });

    it("takes a string with a line break in it, as in old definitions of one", () => {
        const file = parse(`#define LONG "first line\nsecond line"\n#define OPEN "no end\nint x;\n`);
        expect(directives(file)).toEqual([`#define LONG "first line\nsecond line"`, `#define OPEN "no end`]);
        expect(errors(file)).toEqual([]);
    });

    it("does not end with the line break of a last line that is continued into nothing", () => {
        const file = parse(`#define LIST ({ \\\n  1, \\\n}) \\\n\n#define NEXT \\\n`);
        expect(directives(file)).toEqual([`#define LIST ({ \\\n  1, \\\n}) \\`, `#define NEXT \\`]);
    });

    it("has Windows line endings", () => {
        const file = parseAsTrivia(`#define A(x) foo(x); \\\r\n  bar(x)\r\n#ifdef B\r\nint  y;\r\n#endif\r\n#if 0\r\nnot code\r\n#endif\r\n`);
        expect(directives(file)).toEqual([`#define A(x) foo(x); \\\r\n  bar(x)`, `#ifdef B`, `#endif`, `#if 0`, `#endif`]);
        expect(skipped(file)).toEqual(["not code\r\n"]);
        expect(errors(file)).toEqual([]);
    });

    it("is not a closure at the start of a line", () => {
        const file = parseAsTrivia(`mixed *a = ({\n#'foo,\n  #'bar,\n#'[..<],\n#'+\n});`);
        expect(directives(file)).toEqual([]);
        expect(errors(file)).toEqual([]);
    });

    it("is not text in a string, a comment or a text block", () => {
        const file = parseAsTrivia(`void f() {\n  x = @TEXT\n#define NOT_ONE   1\nTEXT;\n  y = "a\\\n#if not this\\\n";\n  /*\n#if not this   either\n   */\n  // \\\n}`, {}, FluffOS);
        expect(directives(file)).toEqual([]);
        expect(errors(file)).toEqual([]);
    });

    it("is not a # that is not first on its line", () => {
        const file = parse(`int x; #define A 1\n`, {}, FluffOS);
        expect(directives(file)).toEqual([]);
    });

    it("is one at the very start and at the very end of the text", () => {
        expect(directives(parse(`#define A`))).toEqual(["#define A"]);
        expect(directives(parse(`int x;\n#endif`))).toEqual(["#endif"]);
        expect(directives(parse(`#`))).toEqual([]);
    });
});

describe("the branches of a conditional when directives are preserved", () => {
    it("are all parsed by default, also ones that do not compile together", () => {
        const file = parseAsTrivia(`#ifdef A\nint x = 1;\n#elif defined(B)\nint x = 2;\n#else\nint x = 3;\n#endif\n`);
        expect(errors(file)).toEqual([]);
        expect(file.statements.length).toBe(3);
        expect(file.inactiveCodeRanges).toEqual([]);
    });

    it("are parsed if includeBranch says so, which is asked once for each directive that opens one", () => {
        const text = `#ifdef A\nint a;\n#elif B\nint b;\n#else\nint c;\n#endif\n#ifndef D\nint d;\n#endif\n#if E\nint e;\n#endif\n`;
        const asked: string[] = [];
        const file = parseAsTrivia(text, {
            includeBranch: directive => {
                asked.push(text.substring(directive.pos, directive.end));
                return directive.name === "elif" || directive.name === "ifndef";
            },
        });
        expect(asked).toEqual(["#ifdef A", "#elif B", "#else", "#ifndef D", "#if E"]);
        expect(file.statements.map(s => (s as lpc.VariableStatement).declarationList.declarations[0].name.getText(file))).toEqual(["b", "d"]);
        expect(skipped(file)).toEqual(["int a;\n", "int c;\n", "int e;\n"]);
        expect(errors(file)).toEqual([]);
    });

    it("are asked about once, though the parser looks ahead over a directive", () => {
        // whether `x` starts a declaration is decided by looking at the tokens after it
        const text = `void f() {\n  x\n#ifdef A\n  y\n#else\n  = 1\n#endif\n  ;\n  foo(\n#ifdef B\n  1\n#endif\n  );\n}\n`;
        const asked: string[] = [];
        const file = parse(text, { includeBranch: directive => (asked.push(directive.name), directive.name !== "ifdef") });
        expect(asked).toEqual(["ifdef", "else", "ifdef"]);
        expect(directives(file)).toEqual(["#ifdef A", "#else", "#endif", "#ifdef B", "#endif"]);
        expect(skipped(file)).toEqual(["  y\n", "  1\n"]);
        expect(errors(file)).toEqual([]);
    });

    it("let alternatives with unbalanced brackets be parsed one at a time", () => {
        const text = `#ifdef A\nvoid f(int x) {\n#else\nvoid f(int x, int y) {\n#endif\n  foo();\n}\n`;
        const first = parseAsTrivia(text, { includeBranch: d => d.name === "ifdef" });
        const second = parseAsTrivia(text, { includeBranch: d => d.name === "else" });
        expect(errors(first)).toEqual([]);
        expect(errors(second)).toEqual([]);
        expect((first.statements[0] as lpc.FunctionDeclaration).parameters.length).toBe(1);
        expect((second.statements[0] as lpc.FunctionDeclaration).parameters.length).toBe(2);
        expect(directives(first)).toEqual(directives(second));
    });

    it("have their directives recorded when they are not parsed, without includeBranch being asked", () => {
        const text = `#ifdef A\n# ifdef B\nint b;\n# else\nint c;\n# endif\n#define IN_A\n#else\nint d;\n#endif\n`;
        const asked: string[] = [];
        const file = parseAsTrivia(text, { includeBranch: d => (asked.push(d.name), d.name !== "ifdef") });
        expect(asked).toEqual(["ifdef", "else"]);
        expect(directives(file)).toEqual(["#ifdef A", "# ifdef B", "# else", "# endif", "#define IN_A", "#else", "#endif"]);
        expect(skipped(file)).toEqual(["# ifdef B\nint b;\n# else\nint c;\n# endif\n#define IN_A\n"]);
        expect(file.statements.length).toBe(1);
    });

    it("are read as tokens when they are not parsed, so a directive is the same in every parse", () => {
        // the `#else` and `#endif` in the comment, the string and the text block end no branch
        const text = `#ifdef A\n/*\n#else\n*/\nx = "\\\n#endif\\\n" + @END\n#else\nEND;\n#else\nint b;\n#endif\n`;
        const all = parse(text, {}, FluffOS);
        const none = parse(text, { includeBranch: () => false }, FluffOS);
        expect(directives(all)).toEqual(["#ifdef A", "#else", "#endif"]);
        expect(directives(none)).toEqual(directives(all));
        expect(errors(none)).toEqual([]);
        expect(none.statements.length).toBe(0);
    });

    it("have a closure operator read as one token when they are not parsed, as the parser reads it", () => {
        // the `({` of `#'({` opens no brace, so the `}` after it ends the substitution of the template,
        // and the `#endif` in the template's text ends no branch
        const text = "#ifdef A\nx = `${#'({}\n#endif\n` + #'[..<] + #'foo + 'sym;\n#else\nint b;\n#endif\n";
        const all = parse(text, {}, FluffOS);
        const none = parse(text, { includeBranch: () => false }, FluffOS);
        expect(directives(all)).toEqual(["#ifdef A", "#else", "#endif"]);
        expect(directives(none)).toEqual(directives(all));
        expect(skipped(none)).toEqual(["x = `${#'({}\n#endif\n` + #'[..<] + #'foo + 'sym;\n", "int b;\n"]);
    });

    it("report no error of a branch that is not parsed", () => {
        const text = `#ifdef A\nint x = "unterminated;\nvoid f( {\n#else\nint y;\n#endif\n`;
        expect(errors(parse(text, { includeBranch: d => d.name === "else" }))).toEqual([]);
        expect(errors(parse(text)).length).toBeGreaterThan(0);
    });

    it("go on to the end of the text when they are not closed and not parsed", () => {
        const file = parse(`int a;\n#ifdef A\nint b;\n`, { includeBranch: () => false });
        expect(skipped(file)).toEqual(["int b;\n"]);
        expect(file.statements.length).toBe(1);
        expect(errors(file)).toEqual([]);
    });
});

describe("#if 0 when directives are preserved", () => {
    it("has a body that is not read at all, as it need not be code", () => {
        const text = `int x=1;\n#if 0\nThis isn't   code, it's "text\n#ifdef A\n  { ( \`\n#endif\n@@@ /*\n#else\nint   y=2;\n#endif\n`;
        const file = parseAsTrivia(text);
        expect(errors(file)).toEqual([]);
        expect(skipped(file)).toEqual([`This isn't   code, it's "text\n#ifdef A\n  { ( \`\n#endif\n@@@ /*\n`]);
        // the directives of the body are not read either
        expect(directives(file)).toEqual(["#if 0", "#else", "#endif"]);
        expect(file.statements.length).toBe(2);
    });

    it("is not read whatever includeBranch would say, and its #else is", () => {
        const asked: string[] = [];
        const file = parse(`#if 0\nnot "code\n#else\nint y;\n#endif\n`, { includeBranch: d => (asked.push(d.name), true) });
        expect(asked).toEqual(["else"]);
        expect(skipped(file)).toEqual([`not "code\n`]);
        expect(file.statements.length).toBe(1);
        expect(errors(file)).toEqual([]);
    });

    it.each([`#if 0`, `#if (0)`, `#if 00 // off`, `#if 0 /* off */`, `# if\t0  `, `#if 1\nint a;\n#elif 0`])("is %j", directive => {
        const file = parse(`${directive}\nit's not code\n#endif\n`);
        expect(skipped(file)).toEqual([`it's not code\n`]);
        expect(errors(file)).toEqual([]);
    });

    it.each([
        [`#if \\\n0\nit's not code\n#endif\n`, []],
        [`#if 1\nint a;\n#elif \\\r\n  (0) // off\r\nit's not code\r\n#endif\r\n`, ["if"]],
    ])("is one whose condition is on a continued line: %j", (text, expectedAsked) => {
        const asked: string[] = [];
        const file = parse(text, { includeBranch: d => (asked.push(d.name), true) });
        expect(skipped(file).map(s => s.trim())).toEqual([`it's not code`]);
        expect(asked).toEqual(expectedAsked);
        expect(errors(file)).toEqual([]);
    });

    it.each([`#if 1`, `#if 0 + 1`, `#if O`, `#ifdef 0`, `#ifndef 0`, `#if !0`])("is not %j", directive => {
        expect(skipped(parse(`${directive}\nint x;\n#endif\n`))).toEqual([]);
    });

    it("is skipped inside a branch that is not parsed", () => {
        const text = `#ifdef A\nint a;\n#if 0\nit's not code\n#else\nint b;\n#endif\n#else\nint c;\n#endif\n`;
        const file = parse(text, { includeBranch: d => d.name !== "ifdef" });
        expect(directives(file)).toEqual(["#ifdef A", "#if 0", "#else", "#endif", "#else", "#endif"]);
        expect(skipped(file)).toEqual([`int a;\n#if 0\nit's not code\n#else\nint b;\n#endif\n`]);
        expect(errors(file)).toEqual([]);
    });

    it("counts the conditionals in its body, from its first line on", () => {
        const file = parse(`#if 0\n#ifdef A\nit's\n#else\nnot\n#endif\n  #  if B\ncode\n#endif\n#endif\nint x;\n`);
        expect(skipped(file)).toEqual([`#ifdef A\nit's\n#else\nnot\n#endif\n  #  if B\ncode\n#endif\n`]);
        expect(directives(file)).toEqual(["#if 0", "#endif"]);
        expect(errors(file)).toEqual([]);
    });

    it("may be empty", () => {
        const file = parse(`#if 0\n#endif\nint x;\n#if 0`);
        expect(skipped(file)).toEqual([]);
        expect(directives(file)).toEqual(["#if 0", "#endif", "#if 0"]);
    });

    it("is skipped the same when the parser first reads it while looking ahead", () => {
        // whether `({` starts a declaration is decided by looking at the tokens after it
        const text = `void f() {\n  dest_dir =\n    ({\n#if 0\n  "it's, "west",\n#else\n  "town/center", "west",\n#endif\n    });\n  x\n#if 0\n  it's\n#endif\n  = 1;\n}\n`;
        const file = parseAsTrivia(text);
        expect(skipped(file)).toEqual([`  "it's, "west",\n`, `  it's\n`]);
        expect(errors(file)).toEqual([]);
    });

    it("goes on to the end of the text when it is not closed", () => {
        const file = parse(`int x;\n#if 0\nit's not code\n`);
        expect(skipped(file)).toEqual([`it's not code\n`]);
        expect(errors(file)).toEqual([]);
    });
});

describe("nothing is evaluated, expanded or included when directives are preserved", () => {
    it("a macro stays an identifier", () => {
        const text = `#define ONE 1\n#define ADD(a, b) ((a) + (b))\nint x = ADD(ONE, 2);\nstring f() { return __FILE__ + __DIR__ + __FUNCTION__; }\n`;
        // (the built-in ones are expanded by any other parse, so this one is not compared with it)
        const file = parse(text);
        expect(errors(file)).toEqual([]);
        const initializer = (file.statements[0] as lpc.VariableStatement).declarationList.declarations[0].initializer as lpc.CallExpression;
        expect(lpc.isCallExpression(initializer) && initializer.expression.getText(file)).toBe("ADD");
        expect(initializer.arguments.map(a => lpc.Debug.formatSyntaxKind(a.kind))).toEqual(["Identifier", "IntLiteral"]);
        const names: string[] = [];
        const visit = (node: lpc.Node): void => {
            if (lpc.isIdentifier(node)) names.push(node.text);
            lpc.forEachChild(node, visit);
        };
        visit(file.statements[1]);
        expect(names).toEqual(["f", "__FILE__", "__DIR__", "__FUNCTION__"]);
    });

    it("a macro from the configuration is not expanded either", () => {
        const options: lpc.CreateSourceFileOptions = { languageVersion: lpc.ScriptTarget.LPC, configDefines: new Map([["DEBUG", "1 +"]]), globalIncludes: ["/global.h"], preserveDirectives: {} };
        const file = lpc.createSourceFile("/test.c", `int x = DEBUG;\n`, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, LDMud);
        expect(errors(file)).toEqual([]);
        expect((file.statements[0] as lpc.VariableStatement).declarationList.declarations[0].initializer!.kind).toBe(lpc.SyntaxKind.Identifier);
    });

    it("a condition is not evaluated, and an #include is not entered, so no file handler is needed", () => {
        const file = parse(`#include "/no/such/file.h"\n#include <more.h>\n#if defined(A) && (B > 2\nint x;\n#elif\nint y;\n#endif\n#define A\n#define A\n#undef\n`);
        expect(errors(file)).toEqual([]);
        expect(file.statements.length).toBe(2);
        expect(file.includes).toBeUndefined();
    });

    it("a pragma is not applied", () => {
        const file = parse(`#pragma pedantic\n#else trailing text\n#endif trailing text\nint x;\n`);
        expect(errors(file)).toEqual([]);
    });
});

describe("a parse that does not preserve directives", () => {
    it("has no directives, and is not changed by one that does", () => {
        const text = `#define ONE 1\n#if 0\nint a;\n#else\nint b = ONE;\n#endif\n  #define INDENTED\n`;
        const before = parseCompiled(text, FluffOS);
        parse(text, {}, FluffOS);
        const after = parseCompiled(text, FluffOS);
        expect(before.preservedDirectives).toBeUndefined();
        expect(shape(after)).toEqual(shape(before));
        expect(errors(after)).toEqual(errors(before));
        // `ONE` was expanded, and the first branch is inactive
        expect(shape(before).some(line => line.startsWith("IntLiteral"))).toBe(true);
        expect(before.inactiveCodeRanges!.length).toBe(1);
    });
});

describe("the tokens of a file whose directives are preserved", () => {
    const tokens = (file: lpc.SourceFile) => file.preservedTokens!.map(t => `${lpc.Debug.formatSyntaxKind(t.kind)} ${file.text.substring(t.pos, t.end)}`);
    const tokensOfKind = (file: lpc.SourceFile, ...kinds: lpc.SyntaxKind[]) => file.preservedTokens!.filter(t => kinds.includes(t.kind)).map(t => file.text.substring(t.pos, t.end));
    const comments = (file: lpc.SourceFile) => tokensOfKind(file, lpc.SyntaxKind.SingleLineCommentTrivia, lpc.SyntaxKind.MultiLineCommentTrivia);

    /** What no token covers is white space, and the tokens are in the order of the text. */
    function expectTokensToCoverText(file: lpc.SourceFile): void {
        let pos = 0;
        for (const token of file.preservedTokens!) {
            expect(token.pos).toBeGreaterThanOrEqual(pos);
            expect(token.end).toBeGreaterThan(token.pos);
            expect(file.text.substring(pos, token.pos)).toMatch(/^\s*$/);
            pos = token.end;
        }
        expect(file.text.substring(pos)).toMatch(/^\s*$/);
    }

    it("are those the parser read, with the comments, directives and skipped branches between them", () => {
        const text = `// a file\n#ifdef A\nint x = 1; /* one */\n#else // not A\nint x = 2;\n#endif\n#if 0\nit's not code\n#endif\n`;
        const file = parse(text, { includeBranch: d => d.name !== "else" });
        expect(tokens(file)).toEqual([
            "SingleLineCommentTrivia // a file",
            "DirectiveTrivia #ifdef A",
            "IntKeyword int",
            "Identifier x",
            "EqualsToken =",
            "IntLiteral 1",
            "SemicolonToken ;",
            "MultiLineCommentTrivia /* one */",
            "DirectiveTrivia #else // not A",
            "SkippedBranchTrivia int x = 2;\n",
            "DirectiveTrivia #endif",
            "DirectiveTrivia #if 0",
            "SkippedBranchTrivia it's not code\n",
            "DirectiveTrivia #endif",
        ]);
        expectTokensToCoverText(file);
    });

    it("have what the tree leaves out: semicolons, commas, the `in` of a foreach", () => {
        const file = parse(`void f() { foreach (a, b in m) ; ; return ({ 1, 2, }); }`);
        expect(errors(file)).toEqual([]);
        expect(tokens(file).slice(5)).toEqual([
            "ForEachKeyword foreach", "OpenParenToken (", "Identifier a", "CommaToken ,", "Identifier b", "InKeyword in", "Identifier m", "CloseParenToken )",
            "SemicolonToken ;", "SemicolonToken ;", "ReturnKeyword return", "OpenParenBraceToken ({", "IntLiteral 1", "CommaToken ,", "IntLiteral 2", "CommaToken ,",
            "CloseBraceToken }", "CloseParenToken )", "SemicolonToken ;", "CloseBraceToken }",
        ]);
    });

    it("have a template as the parser reads it", () => {
        const file = parse("void f() { s = `a${b + `c${d}`}e` + `plain`; }", {}, FluffOS);
        expect(errors(file)).toEqual([]);
        expect(tokens(file).slice(7, -2)).toEqual([
            "TemplateHead `a${", "Identifier b", "PlusToken +", "TemplateHead `c${", "Identifier d", "TemplateTail }`", "TemplateTail }e`", "PlusToken +", "NoSubstitutionTemplateLiteral `plain`",
        ]);
        expectTokensToCoverText(file);
    });

    it("have a closure operator as one token, and the operators the parser puts together", () => {
        const file = parse(`void f() { a = #'[..<]; b = #'+=; c = #'({; d = #'foo; x >>= 1; y = a >> b; <int|string>* z; }`);
        expect(errors(file)).toEqual([]);
        expect(tokensOfKind(file, lpc.SyntaxKind.ClosureOperatorToken)).toEqual(["[..<]", "+=", "({"]);
        expect(tokens(file)).toEqual(expect.arrayContaining(["LambdaToken #'", "Identifier foo", "GreaterThanGreaterThanEqualsToken >>=", "GreaterThanGreaterThanToken >>", "LessThanToken <", "GreaterThanToken >"]));
        expectTokensToCoverText(file);
    });

    it("have each token once, though the parser looks ahead and tries more than one reading", () => {
        const text = `void f() {\n  x\n#ifdef A\n  [1]\n#endif\n  = (int)y;\n  int *a, b = (a ? 1 : 2);\n  foo(({ 1 }), ([ 2: 3 ]), (: $1 :));\n}\n`;
        const file = parse(text, {}, FluffOS);
        expect(errors(file)).toEqual([]);
        expectTokensToCoverText(file);
        expect(file.preservedTokens!.map(t => text.substring(t.pos, t.end)).join(" ")).toBe(
            "void f ( ) { x #ifdef A [ 1 ] #endif = ( int ) y ; int * a , b = ( a ? 1 : 2 ) ; foo ( ({ 1 } ) , ([ 2 : 3 ] ) , ( : $1 : ) ) ; }");
    });

    it("have a comment that ends a directive's line as part of the directive", () => {
        const file = parse(`#define A 1 // one\n#define B 2 /* two */\n#define C 3 /* three\n   and more */\nint x; // x\n`);
        expect(tokensOfKind(file, lpc.SyntaxKind.DirectiveTrivia)).toEqual(["#define A 1 // one", "#define B 2 /* two */", "#define C 3"]);
        expect(comments(file)).toEqual(["/* three\n   and more */", "// x"]);
        expectTokensToCoverText(file);
    });

    it("have no token of a branch that was not parsed, and none for an empty one", () => {
        const file = parse(`#ifdef A\nint a; // a\n# define B\n#endif\n#if 0\n#endif\nint c;\n`, { includeBranch: () => false });
        expect(tokens(file)).toEqual([
            "DirectiveTrivia #ifdef A",
            "SkippedBranchTrivia int a; // a\n# define B\n",
            "DirectiveTrivia #endif",
            "DirectiveTrivia #if 0",
            "DirectiveTrivia #endif",
            "IntKeyword int",
            "Identifier c",
            "SemicolonToken ;",
        ]);
        // (the directive of the branch is still one of the file's)
        expect(directives(file)).toEqual(["#ifdef A", "# define B", "#endif", "#if 0", "#endif"]);
    });

    it("have a doc comment as one comment, also when it is parsed", () => {
        const options: lpc.CreateSourceFileOptions = { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseAll, preserveDirectives: {} };
        const text = `/**\n * Adds.\n * @param {int|string} a the first\n * @returns {int} the sum\n */\nint f(int a) { return a; }\n`;
        const file = lpc.createSourceFile("/test.c", text, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, LDMud);
        expect(errors(file)).toEqual([]);
        expect((file.statements[0] as lpc.FunctionDeclaration).jsDoc?.length).toBe(1);
        expect(comments(file).length).toBe(1);
        expect(tokens(file).slice(1)).toEqual(["IntKeyword int", "Identifier f", "OpenParenToken (", "IntKeyword int", "Identifier a", "CloseParenToken )", "OpenBraceToken {", "ReturnKeyword return", "Identifier a", "SemicolonToken ;", "CloseBraceToken }"]);
        expectTokensToCoverText(file);
    });

    it("have the tokens of code with errors too", () => {
        const file = parse(`void f() { foo(; ) } } int x = ;\n"unterminated\n#endif\n$ \\ @ \`\n`);
        expect(errors(file).length).toBeGreaterThan(0);
        expectTokensToCoverText(file);
    });

    it("have no token for the line of a shebang, and none for the end of the file", () => {
        const file = parse(`#!/usr/bin/driver // not a comment\nint x;\n`);
        expect(tokens(file)).toEqual(["IntKeyword int", "Identifier x", "SemicolonToken ;"]);
    });

    it("are not there when directives are not preserved", () => {
        expect(parseCompiled(`int x;\n`).preservedTokens).toBeUndefined();
    });
});
