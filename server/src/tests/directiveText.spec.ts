import * as lpc from "./_namespaces/lpc.js";

/**
 * What belongs to the line of a directive, as the drivers read it (#502), both when the
 * directives are acted on and when they are preserved:
 *
 * - a template is text to FluffOS, like a string: a `//` or a `/*` in it opens no comment
 *   (the SC_DIRECTIVE_TEMPLATE state of lexer.l). LDMud has no templates;
 * - FluffOS takes comments between the `#` and the name (SC_DIRECTIVE). To LDMud the name is
 *   then empty, which is no directive (handle_preprocessor_statement in lex.c);
 * - a `//` comment goes on in the next line if its line ends in a backslash: on a directive's
 *   line to both drivers (SC_DIRECTIVE_LINE_COMMENT; skip_pp_comment in lex.c), and to LDMud
 *   in code as well, where FluffOS ends the comment with its line;
 * - the two characters that open a comment may have the end of a continued line between them.
 */

const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;
const variants: [string, lpc.LanguageVariant][] = [["LDMud", LDMud], ["FluffOS", FluffOS]];

function parse(text: string, variant: lpc.LanguageVariant, preserve: boolean): lpc.SourceFile {
    const options: lpc.CreateSourceFileOptions = {
        languageVersion: lpc.ScriptTarget.LPC,
        jsDocParsingMode: lpc.JSDocParsingMode.ParseNone,
        preserveDirectives: preserve ? {} : undefined,
    };
    return lpc.createSourceFile("/test.c", text, options, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
}

const compiled = (text: string, variant: lpc.LanguageVariant) => parse(text, variant, /*preserve*/ false);
const preserved = (text: string, variant: lpc.LanguageVariant) => parse(text, variant, /*preserve*/ true);

const errors = (file: lpc.SourceFile) => file.parseDiagnostics.map(d => lpc.flattenDiagnosticMessageText(d.messageText, "\n"));
const directives = (file: lpc.SourceFile) => file.preservedDirectives!.map(d => file.text.substring(d.pos, d.end));
const statements = (file: lpc.SourceFile) => file.statements.map(s => s.getText(file));
const names = (file: lpc.SourceFile) => file.statements.map(s => (s as lpc.VariableStatement).declarationList.declarations[0].name.getText(file));
const comments = (file: lpc.SourceFile) =>
    file.preservedTokens!.filter(t => t.kind === lpc.SyntaxKind.SingleLineCommentTrivia || t.kind === lpc.SyntaxKind.MultiLineCommentTrivia).map(t => file.text.substring(t.pos, t.end));

/** The initializer of the last variable of a file, as the parser read it after expanding macros. */
function lastInitializer(file: lpc.SourceFile): string {
    const statement = file.statements[file.statements.length - 1] as lpc.VariableStatement;
    const result: string[] = [];
    const visit = (node: lpc.Node): void => {
        if (lpc.isIdentifier(node) || lpc.isStringLiteral(node) || node.kind === lpc.SyntaxKind.IntLiteral || node.kind === lpc.SyntaxKind.NoSubstitutionTemplateLiteral) {
            result.push((node as lpc.Identifier | lpc.LiteralExpression).text);
        }
        else if (lpc.isBinaryExpression(node)) {
            visit(node.left);
            result.push(lpc.tokenToString(node.operatorToken.kind)!);
            visit(node.right);
        }
        else {
            lpc.forEachChild(node, visit);
        }
    };
    visit(statement.declarationList.declarations[0].initializer!);
    return result.join(" ");
}

describe("a template in a directive (FluffOS)", () => {
    it.each([
        ["a block comment's start", "#define T `a/*b`\nstring s = T;\n/* c */\n", "#define T `a/*b`", "a/*b"],
        ["a line comment's start", "#define T `http://x`\nstring s = T;\n", "#define T `http://x`", "http://x"],
        ["a line comment's start before a continued line", "#define T `abc// \\\n def`\nstring s = T;\n", "#define T `abc// \\\n def`", "abc//  def"],
        ["a quote", "#define T `it's \"x\"`\nstring s = T;\n", "#define T `it's \"x\"`", "it's \"x\""],
    ])("has %s as text", (_, text, directive, value) => {
        const file = preserved(text, FluffOS);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual([directive]);
        expect(statements(file)).toEqual(["string s = T;"]);

        const expanded = compiled(text, FluffOS);
        expect(errors(expanded)).toEqual([]);
        expect(lastInitializer(expanded)).toBe(value);
    });

    it("ends with its line if it is not closed", () => {
        const file = preserved("#define T `abc\nint x;\n", FluffOS);
        expect(directives(file)).toEqual(["#define T `abc"]);
        expect(statements(file)).toEqual(["int x;"]);
    });

    it("is no template to LDMud, where the backtick is text and a comment starts after it", () => {
        const file = preserved("#define T `a/*b`\nint x;\n/* c */\nint y;\n", LDMud);
        expect(directives(file)).toEqual(["#define T `a"]);
        expect(comments(file)).toEqual(["/*b`\nint x;\n/* c */"]);
        expect(statements(file)).toEqual(["int y;"]);
    });
});

describe("a comment between the # and the name of a directive", () => {
    it.each([
        ["one comment", "# /*c*/ define X 1\nint y = X;\n", "# /*c*/ define X 1"],
        ["a comment right after the #", "#/*c*/define X 1\nint y = X;\n", "#/*c*/define X 1"],
        ["two comments", "#\t/* a */ /* b */\tdefine X 1\nint y = X;\n", "#\t/* a */ /* b */\tdefine X 1"],
    ])("is read over by FluffOS: %s", (_, text, directive) => {
        const file = preserved(text, FluffOS);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual([directive]);
        expect(file.preservedDirectives![0].name).toBe("define");
        expect(text.substring(file.preservedDirectives![0].argument.pos, file.preservedDirectives![0].argument.end).trim()).toBe("X 1");
        expect(statements(file)).toEqual(["int y = X;"]);

        const expanded = compiled(text, FluffOS);
        expect(errors(expanded)).toEqual([]);
        expect(expanded.statements[0].kind).toBe(lpc.SyntaxKind.DefineDirective);
        expect(lastInitializer(expanded)).toBe("1");
    });

    it("is read over in the directives of a conditional (FluffOS)", () => {
        const text = "# /*c*/ ifdef NOT_DEFINED\nthis isn't code\n# /*c*/ else\nint x;\n# /*c*/ endif\nint y;\n";
        const expanded = compiled(text, FluffOS);
        expect(errors(expanded)).toEqual([]);
        expect(names(expanded)).toEqual(["x", "y"]);

        const file = preserved(text.replace("ifdef NOT_DEFINED", "if 0"), FluffOS);
        expect(errors(file)).toEqual([]);
        expect(file.preservedDirectives!.map(d => d.name)).toEqual(["if", "else", "endif"]);
        expect(statements(file)).toEqual(["int x;", "int y;"]);
    });

    it("leaves the name on its own position, so that it is found again", () => {
        const text = "# /*c*/ define X 1\n";
        const define = compiled(text, FluffOS).statements[0] as lpc.DefineDirective;
        expect(text.substring(lpc.skipTrivia(text, define.name.pos), define.name.end)).toBe("X");
    });

    it.each([false, true])("makes the line no directive to LDMud (directives preserved: %s)", preserve => {
        const file = parse("# /*c*/ define X 1\nint y;\n", LDMud, preserve);
        expect(errors(file)).not.toEqual([]);
        if (preserve) expect(directives(file)).toEqual([]);
    });

    it("is not looked for where no name follows", () => {
        expect(directives(preserved("# /* no name */\nint y;\n", FluffOS))).toEqual([]);
    });
});

describe.each(variants)("a // comment of a directive that ends in a backslash (%s)", (_, variant) => {
    it.each([
        ["a define", "#define X 1 // note \\\nthis line is not compiled\nint y = X;\n", "1"],
        ["a define with parameters", "#define F(a) (a) // note \\\nthis line is not compiled\nint y = F(2);\n", "2"],
        ["a define, over two lines", "#define X 1 // note \\\nnot compiled \\\nnor is this\nint y = X;\n", "1"],
        ["a define whose text is continued too", "#define X 1 + \\\n  2 // note \\\nthis line is not compiled\nint y = X;\n", "1 + 2"],
        ["a define in a file with CRLF line ends", "#define X 1 // note \\\r\nthis line is not compiled\r\nint y = X;\r\n", "1"],
    ])("goes on in the next line: %s", (_, text, value) => {
        const expanded = compiled(text, variant);
        expect(errors(expanded)).toEqual([]);
        expect(expanded.statements.length).toBe(2);
        expect(lastInitializer(expanded)).toBe(value);

        const file = preserved(text, variant);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual([text.substring(0, text.indexOf("int y") - (text.includes("\r") ? 2 : 1))]);
        expect(statements(file)).toEqual([text.substring(text.indexOf("int y")).trim()]);
    });

    it.each([
        ["#ifdef", "#ifdef NOT_DEFINED // note \\\n#endif is part of the note\nthis isn't code\n#endif\nint y;\n"],
        ["#if", "#if 0 // note \\\n#endif is part of the note\nthis isn't code\n#endif\nint y;\n"],
        ["#else", "#if 1\n#else // note \\\n#endif is part of the note\nthis isn't code\n#endif\nint y;\n"],
        ["#include", "#include \"not_found.h\" // note \\\nthis line is not compiled\nint y;\n"],
        ["#undef", "#undef X // note \\\nthis line is not compiled\nint y;\n"],
        ["#pragma", "#pragma strict_types // note \\\nthis line is not compiled\nint y;\n"],
    ])("goes on in the next line of an %s", (_, text) => {
        const expanded = compiled(text, variant);
        expect(errors(expanded)).toEqual([]);
        expect(statements(expanded).pop()).toBe("int y;");
    });

    it("ends with its line if no backslash ends that", () => {
        const text = "#define X 1 // a path: C:\\dir\\ \nint y = X;\n";
        expect(errors(compiled(text, variant))).toEqual([]);
        expect(lastInitializer(compiled(text, variant))).toBe("1");
        expect(directives(preserved(text, variant))).toEqual(["#define X 1 // a path: C:\\dir\\"]);
    });

    it("may end the file with its backslash", () => {
        expect(errors(compiled("#define X 1 // note \\", variant))).toEqual([]);
        expect(directives(preserved("#define X 1 // note \\\n", variant))).toEqual(["#define X 1 // note \\"]);
    });
});

describe("a // comment in code that ends in a backslash", () => {
    const text = "int a; // note \\\nint b;\nint c;\n";

    it.each([false, true])("goes on in the next line to LDMud (directives preserved: %s)", preserve => {
        const file = parse(text, LDMud, preserve);
        expect(errors(file)).toEqual([]);
        expect(statements(file)).toEqual(["int a;", "int c;"]);
        if (preserve) expect(comments(file)).toEqual(["// note \\\nint b;"]);
    });

    it.each([false, true])("ends with its line to FluffOS (directives preserved: %s)", preserve => {
        const file = parse(text, FluffOS, preserve);
        expect(errors(file)).toEqual([]);
        expect(statements(file)).toEqual(["int a;", "int b;", "int c;"]);
        if (preserve) expect(comments(file)).toEqual(["// note \\"]);
    });

    it("goes on over each line that ends in a backslash (LDMud)", () => {
        const file = preserved("// one \\\n// two \\\nint b;\nint c;\n", LDMud);
        expect(comments(file)).toEqual(["// one \\\n// two \\\nint b;"]);
        expect(statements(file)).toEqual(["int c;"]);
    });
});

describe.each(variants)("a comment whose two first characters are on two lines (%s)", (_, variant) => {
    it.each([
        ["a block comment", "#define X 10 /\\\n* eaten */ + 5\nint y = X;\n", "#define X 10 /\\\n* eaten */ + 5"],
        ["a line comment", "#define X 10 + 5 /\\\n/ eaten\nint y = X;\n", "#define X 10 + 5 /\\\n/ eaten"],
    ])("is %s", (_, text, directive) => {
        const expanded = compiled(text, variant);
        expect(errors(expanded)).toEqual([]);
        expect(lastInitializer(expanded)).toBe("10 + 5");

        const file = preserved(text, variant);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual([directive]);
    });

    it("is a division where no comment follows the line break", () => {
        const text = "#define X 10 /\\\n  5\nint y = X;\n";
        expect(errors(compiled(text, variant))).toEqual([]);
        expect(lastInitializer(compiled(text, variant))).toBe("10 / 5");
    });
});

describe.each(variants)("a block comment that a directive's line ends in, and that goes on in further lines (%s)", (_, variant) => {
    const tokens = (file: lpc.SourceFile) => file.preservedTokens!.map(t => `${lpc.Debug.formatSyntaxKind(t.kind)} ${JSON.stringify(file.text.substring(t.pos, t.end))}`);

    it("is not part of an #if 0, nor of the lines that this skips", () => {
        const file = preserved("#if 0 /* opened on this line,\nclosed here */\nthis isn't code\n#endif\nint x;\n", variant);
        expect(errors(file)).toEqual([]);
        expect(tokens(file).slice(0, 4)).toEqual([
            'DirectiveTrivia "#if 0"',
            'MultiLineCommentTrivia "/* opened on this line,\\nclosed here */"',
            'SkippedBranchTrivia "this isn\'t code\\n"',
            'DirectiveTrivia "#endif"',
        ]);
        expect(statements(file)).toEqual(["int x;"]);
    });

    it("is not part of a branch that is not parsed", () => {
        const file = parse("#ifdef A /* opened on this line,\nclosed here */\nint a;\n#endif\nint x;\n", variant, /*preserve*/ true);
        const excluded = lpc.createSourceFile("/test.c", file.text, { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseNone, preserveDirectives: { includeBranch: () => false } }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
        expect(errors(excluded)).toEqual([]);
        expect(tokens(excluded).slice(0, 4)).toEqual([
            'DirectiveTrivia "#ifdef A"',
            'MultiLineCommentTrivia "/* opened on this line,\\nclosed here */"',
            'SkippedBranchTrivia "int a;\\n"',
            'DirectiveTrivia "#endif"',
        ]);
        expect(statements(file)).toEqual(["int a;", "int x;"]);
    });

    it("leaves the lines after it to be compiled, when directives are acted on", () => {
        const file = compiled("#if 1 /* opened on this line,\nclosed here */\nint a;\n#endif\n#if 0 /* opened,\nclosed */\nthis isn't code\n#endif\nint x;\n", variant);
        expect(errors(file)).toEqual([]);
        expect(names(file)).toEqual(["a", "x"]);
    });
});

describe("where a node starts after a comment that the scanner read over", () => {
    it.each([false, true])("is after a // comment that goes on over a line break of two characters (LDMud, directives preserved: %s)", preserve => {
        const file = parse("int a; // note \\\r\nignored\r\nint x;\r\n", LDMud, preserve);
        expect(errors(file)).toEqual([]);
        expect(statements(file)).toEqual(["int a;", "int x;"]);
        if (preserve) expect(comments(file)).toEqual(["// note \\\r\nignored"]);
    });

    it("is after each line of such a comment (LDMud)", () => {
        const file = preserved("// one \\\r\n// two \\\r\nignored\r\nint x;\r\n", LDMud);
        expect(statements(file)).toEqual(["int x;"]);
        expect(comments(file)).toEqual(["// one \\\r\n// two \\\r\nignored"]);
    });

    it.each(variants)("is after a comment whose two first characters are on two lines (%s)", (_, variant) => {
        for (const [text, comment] of [
            ["/\\\n* note */\nint x;\n", "/\\\n* note */"],
            ["/\\\r\n* note */\r\nint x;\r\n", "/\\\r\n* note */"],
            ["/\\\n\\\n* note */\nint x;\n", "/\\\n\\\n* note */"],
            ["/\\\n/ note\nint x;\n", "/\\\n/ note"],
        ]) {
            for (const preserve of [false, true]) {
                const file = parse(text, variant, preserve);
                expect(errors(file)).toEqual([]);
                expect(statements(file)).toEqual(["int x;"]);
                if (preserve) expect(comments(file)).toEqual([comment]);
            }
        }
    });

    it.each(variants)("is at a slash that starts no comment (%s)", (_, variant) => {
        const file = compiled("int x = 6 /\\\n  2;\n", variant);
        const initializer = (file.statements[0] as lpc.VariableStatement).declarationList.declarations[0].initializer as lpc.BinaryExpression;
        expect(errors(file)).toEqual([]);
        expect(initializer.operatorToken.getText(file)).toBe("/");
        expect(initializer.right.getText(file)).toBe("2");
    });
});

describe.each(variants)("an #if 0 whose line ends in a comment that starts on two lines (%s)", (_, variant) => {
    const text = "#if 0 /\\\n* note\n#endif\n*/\ndisabled text\n#endif\nint x;\n";

    it("skips the lines after the comment, and none of the comment", () => {
        const file = preserved(text, variant);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual(["#if 0", "#endif"]);
        expect(comments(file)).toEqual(["/\\\n* note\n#endif\n*/"]);
        expect((file.inactiveCodeRanges ?? []).map(r => text.substring(r.pos, r.end))).toEqual(["disabled text\n"]);
        expect(statements(file)).toEqual(["int x;"]);
    });

    it("does so in a branch that is not parsed", () => {
        const source = text.replace("#if 0", "#ifdef A");
        const file = lpc.createSourceFile("/test.c", source, { languageVersion: lpc.ScriptTarget.LPC, jsDocParsingMode: lpc.JSDocParsingMode.ParseNone, preserveDirectives: { includeBranch: () => false } }, /*setParentNodes*/ true, lpc.ScriptKind.LPC, variant);
        expect(errors(file)).toEqual([]);
        expect(directives(file)).toEqual(["#ifdef A", "#endif"]);
        expect((file.inactiveCodeRanges ?? []).map(r => source.substring(r.pos, r.end))).toEqual(["disabled text\n"]);
        expect(statements(file)).toEqual(["int x;"]);
    });

    it("does so when directives are acted on", () => {
        const file = compiled(text, variant);
        expect(errors(file)).toEqual([]);
        expect(statements(file)).toEqual(["int x;"]);
    });
});
