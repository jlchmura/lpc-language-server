import * as lpc from "./_namespaces/lpc.js";
import { createTestLanguageService } from "./harness.js";
import { tagsToMarkdown, IFilePathToResourceConverter } from "../lpcserver/textRendering.js";
import { URI } from "vscode-uri";

/**
 * A parameter's default was nowhere a call site could see it. The hover and signature help
 * printed `string cl` for `string cl = "x"` (LDMud), `string cl: (: "x" :)` (FluffOS) and a
 * documented `@param {string} [cl="x"]` alike, and the hover's `@param` line cut the last
 * down to `[cl]`. All three now show the one way, `string cl="x"`.
 */

const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;

const converter: IFilePathToResourceConverter = { toResource: filepath => URI.file(filepath) };

function display(files: Record<string, string>, driver: lpc.LanguageVariant, call: string, file = "test.c") {
    const { ls, abs } = createTestLanguageService(files, { driverType: driver });
    const source = files[file];
    const pos = source.lastIndexOf(call);
    const info = ls.getQuickInfoAtPosition(abs(file), pos);
    const help = ls.getSignatureHelpItems(abs(file), pos + call.length, undefined);
    const tags = (info?.tags ?? []).map(t => ({ name: t.name, text: t.text?.map(p => p.text).join("") }));
    return {
        hover: info?.displayParts?.map(p => p.text).join("") ?? "",
        params: tags.filter(t => t.name === "param").map(t => t.text),
        markdown: tagsToMarkdown((info?.tags ?? []) as any, converter),
        help: (help?.items ?? []).map(item => item.parameters.map(p => p.displayParts.map(d => d.text).join("")).join(", ")),
    };
}

const one = (source: string, driver: lpc.LanguageVariant, call: string) => display({ "test.c": source }, driver, call);

describe("a documented default, @param [name=default]", () => {
    const source = `public varargs void tell(string message, string cl);

/**
 * Sends a message to this living.
 *
 * @param {string} message - The message
 * @param {string} [cl="tell_player"] - The message class
 */
public varargs void tell(string message, string cl) {
  cl ||= "tell_player";
}

void c() { tell("x"); }
`;

    it("shows in the hover's signature, prototype or no", () => {
        expect(one(source, FluffOS, "tell(").hover).toBe(`function public varargs void tell(string message, string cl="tell_player")`);
        expect(one(source.slice(source.indexOf("/**")), FluffOS, "tell(").hover).toBe(`function public varargs void tell(string message, string cl="tell_player")`);
        expect(one(source, LDMud, "tell(").hover).toBe(`function public varargs void tell(string message, string cl="tell_player")`);
    });

    it("shows in signature help", () => {
        expect(one(source, FluffOS, "tell(").help).toEqual([`string message, string cl="tell_player"`]);
    });

    it("stays on the hover's @param line", () => {
        const { params, markdown } = one(source, FluffOS, "tell(");
        expect(params).toEqual(["{string} message - The message", `{string} [cl="tell_player"] - The message class`]);
        expect(markdown).toContain("*@param* `{string}` `[cl=\"tell_player\"]` — The message class");
    });

    it("keeps a default with spaces and brackets of its own whole", () => {
        const { hover, params, markdown } = one(`/**
 * @param {mapping} [opts = ([ "depth": 1, "tag": "[x]" ])] - The options
 * @param {int*} [ids=({ 1, 2 })]
 * @param {int} [n=-1] - How many
 */
varargs void g(mapping opts, int *ids, int n) {}
void c() { g(); }
`, FluffOS, "g(");
        expect(hover).toBe(`function varargs void g(mapping opts=([ "depth": 1, "tag": "[x]" ]), int* ids=({ 1, 2 }), int n=-1)`);
        expect(params).toEqual([
            `{mapping} [opts=([ "depth": 1, "tag": "[x]" ])] - The options`,
            `{int*} [ids=({ 1, 2 })]`,
            `{int} [n=-1] - How many`,
        ]);
        expect(markdown).toContain("*@param* `{mapping}` `[opts=([ \"depth\": 1, \"tag\": \"[x]\" ])]` — The options");
        expect(markdown).toContain("*@param* `{int*}` `[ids=({ 1, 2 })]`");
        expect(markdown).toContain("*@param* `{int}` `[n=-1]` — How many");
    });

    it("keeps the whitespace inside a string or character default", () => {
        const { hover, params, markdown } = one(`/**
 * @param {string} [sep="  "] - The separator
 * @param {int} [pad=' '] - The padding
 */
varargs void g(string sep, int pad) {}
void c() { g(); }
`, FluffOS, "g(");
        expect(hover).toBe(`function varargs void g(string sep="  ", int pad=' ')`);
        expect(params).toEqual([`{string} [sep="  "] - The separator`, `{int} [pad=' '] - The padding`]);
        expect(markdown).toContain("*@param* `{string}` `[sep=\"  \"]` — The separator");
        expect(markdown).toContain("*@param* `{int}` `[pad=' ']` — The padding");
    });

    it("reads a bracket inside a character default as part of the default", () => {
        const { hover, params, markdown } = one(`/**
 * @param {int} [close=']'] - The delimiter
 * @param {int} [quote='\\''] - The quote
 */
varargs void g(int close, int quote) {}
void c() { g(); }
`, FluffOS, "g(");
        expect(hover).toBe(`function varargs void g(int close=']', int quote='\\'')`);
        expect(params).toEqual([`{int} [close=']'] - The delimiter`, `{int} [quote='\\''] - The quote`]);
        expect(markdown).toContain("*@param* `{int}` `[close=']']` — The delimiter");
        expect(markdown).toContain("*@param* `{int}` `[quote='\\'']` — The quote");
    });

    it("does not take LDMud's lone quote for a character literal", () => {
        const { hover, markdown } = one(`/**
 * @param {closure} [fn=#'this_object] - The closure
 * @param {int*} [ids=({ 1 })] - The ids
 */
varargs void g(closure fn, int *ids) {}
void c() { g(); }
`, LDMud, "g(");
        expect(hover).toBe(`function varargs void g(closure fn=#'this_object, int* ids=({ 1 }))`);
        expect(markdown).toContain("*@param* `{closure}` `[fn=#'this_object]` — The closure");
        expect(markdown).toContain("*@param* `{int*}` `[ids=({ 1 })]` — The ids");
    });

    it("drops the comment's margin from a default that runs over a line", () => {
        const { hover, params } = one(`/**
 * @param {mapping} [m=([ "a": 1,
 *   "b": 2 ])] - The map
 * @param {int} [n=2 *
 *   3] - The count
 */
varargs void g(mapping m, int n) {}
void c() { g(); }
`, FluffOS, "g(");
        expect(hover).toBe(`function varargs void g(mapping m=([ "a": 1, "b": 2 ]), int n=2 * 3)`);
        expect(params).toEqual([`{mapping} [m=([ "a": 1, "b": 2 ])] - The map`, `{int} [n=2 * 3] - The count`]);
    });

    it("fences a default holding a backtick so the hover's code span survives", () => {
        const { params, markdown } = one("/**\n * @param {string} [s=\"`x`\"] - The text\n */\nvarargs void g(string s) {}\nvoid c() { g(); }\n", FluffOS, "g(");
        expect(params).toEqual(["{string} [s=\"`x`\"] - The text"]);
        expect(markdown).toContain("*@param* `{string}` `` [s=\"`x`\"] `` — The text");
    });

    it("reads a bracket inside a template string default as part of the default", () => {
        const { params, markdown } = one("/**\n * @param {string} [s=`a ] ${ f(`b ]`) } // c`] - The text\n */\nvarargs void g(string s) {}\nstring f(string x) { return x; }\nvoid c() { g(); }\n", FluffOS, "g(");
        expect(params).toEqual(["{string} [s=`a ] ${ f(`b ]`) } // c`] - The text"]);
        expect(markdown).toContain("*@param* `{string}` `` [s=`a ] ${ f(`b ]`) } // c`] `` — The text");
    });

    it("reads a brace inside a character literal in a template's ${...} as text", () => {
        const { params, markdown } = one("/**\n * @param {string} [s=`${ '{' } ] ${ '}' }`] - The text\n * @param {int} [n=1] - N\n */\nvarargs void g(string s, int n) {}\nvoid c() { g(); }\n", FluffOS, "g(");
        expect(params).toEqual(["{string} [s=`${ '{' } ] ${ '}' }`] - The text", "{int} [n=1] - N"]);
        expect(markdown).toContain("*@param* `{string}` `` [s=`${ '{' } ] ${ '}' }`] `` — The text");
        expect(markdown).toContain("*@param* `{int}` `[n=1]` — N");
    });

    it("leaves a bracketed name with no default as it was", () => {
        const { hover, params, markdown } = one(`/**\n * @param {string} [cl] - The message class\n */\nvarargs void g(string cl) {}\nvoid c() { g(); }\n`, FluffOS, "g(");
        expect(hover).toBe("function varargs void g(string cl)");
        expect(params).toEqual(["{string} [cl] - The message class"]);
        expect(markdown).toContain("*@param* `{string}` `[cl]` — The message class");
    });

    it("shows on the @overload shape that gives it", () => {
        const { hover, help } = one(`/**
 * @overload
 * @param {string} msg - The message
 * @param {string} [cl="say"] - The message class
 *
 * @overload
 * @param {string} msg - The message
 * @param {object} who - Who to leave out
 * @param {string} [cl="say"] - The message class
 */
varargs void tell(string msg, mixed args...) {}
void c() { tell("x"); }
`, FluffOS, "tell(");
        expect(hover).toBe(`function varargs void tell(string msg, string cl="say") (+1 overload)`);
        expect(help).toEqual([`string msg, string cl="say"`, `string msg, object who, string cl="say"`]);
    });

    it("shows at a call from an inheriting file", () => {
        const base = `/**\n * @param {string} [cl="tell_player"] - The message class\n */\nvarargs void tell(string message, string cl) {}\n`;
        const child = `inherit "/base";\nvoid c() { tell("x"); }\n`;
        expect(display({ "base.c": base, "test.c": child }, FluffOS, "tell(").hover).toBe(`function varargs void tell(string message, string cl="tell_player")`);
    });
});

describe("a default in the parameter list", () => {
    it("shows as name=value from LDMud's form", () => {
        const { hover, help } = one(`void g(int a, string b = "x", int c = a + 1) {}\nvoid c() { g(1); }\n`, LDMud, "g(");
        expect(hover).toBe(`function void g(int a, string b="x", int c=a + 1)`);
        expect(help).toEqual([`int a, string b="x", int c=a + 1`]);
    });

    it("shows as name=value from FluffOS's form, the value out of its functional", () => {
        const { hover, help } = one(`void g(int a, string b: (: "x" :), object who: (: this_player() :)) {}\nvoid c() { g(1); }\n`, FluffOS, "g(");
        expect(hover).toBe(`function void g(int a, string b="x", object who=this_player())`);
        expect(help).toEqual([`int a, string b="x", object who=this_player()`]);
    });

    it("keeps the whitespace inside a string or character default", () => {
        expect(one(`void g(string sep = "  ",   int pad = ' ') {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe(`function void g(string sep="  ", int pad=' ')`);
        expect(one(`void g(string sep: (:  "a  b"  :), int pad: (: ' ' :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe(`function void g(string sep="a  b", int pad=' ')`);
        expect(one(`void g(string s = "a \\"  b",\n    string t = "x" +\n      "y") {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe(`function void g(string s="a \\"  b", string t="x" + "y")`);
    });

    it("stays on one line when a string default holds a line break", () => {
        expect(one(`void g(string s: (: "a\n  b" :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe(`function void g(string s="a\\n  b")`);
        expect(one(`void g(string s: (: "a\r\n  b" :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe(`function void g(string s="a\\n  b")`);
        expect(one(`void g(string s = "a\\\n  b") {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe(`function void g(string s="a  b")`);
        const documented = one(`/**\n * @param {string} [s="a\\\n  b"] - S\n */\nvarargs void g(string s) {}\nvoid c() { g(); }\n`, FluffOS, "g(");
        expect(documented.hover).not.toContain("\n");
    });

    it("reads a backslash with the character it escapes", () => {
        // two backslashes, then a real line break: a backslash and a line break, not a continuation
        expect(one(`void g(string s: (: "a\\\\\n  b" :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe(`function void g(string s="a\\\\\\n  b")`);
        // three: a backslash, then a continuation
        expect(one(`void g(string s = "a\\\\\\\n  b") {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe(`function void g(string s="a\\\\  b")`);
        expect(one(`void g(string s = "a\\\\", string t = "b") {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe(`function void g(string s="a\\\\", string t="b")`);
    });

    it("keeps a FluffOS template string's text, and reads its ${...} as code", () => {
        expect(one("void g(string s: (: `http://x  y` :), int n: (: 1 :)) {}\nvoid c() { g(); }\n", FluffOS, "g(").hover)
            .toBe("function void g(string s=`http://x  y`, int n=1)");
        expect(one("void g(int a, string s: (: `a  ${ a  /* note */ +  1 } // b ${ `in  ${ a }` } \"q` :)) {}\nvoid c() { g(1); }\n", FluffOS, "g(").hover)
            .toBe("function void g(int a, string s=`a  ${ a + 1 } // b ${ `in  ${ a }` } \"q`)");
        expect(one("void g(string s: (: `a\n  b \\` c` :)) {}\nvoid c() { g(); }\n", FluffOS, "g(").hover)
            .toBe("function void g(string s=`a\\n  b \\` c`)");
    });

    it("shows a functional with a list for a body whole", () => {
        const source = `string foo(string x) { return x; }\nvoid g(mixed value: (: foo, "x" :), int n: (: 1 :)) {}\nvoid c() { g(); }\n`;
        const { hover, help } = one(source, FluffOS, "g(");
        expect(hover).toBe(`function void g(mixed value=(: foo, "x" :), int n=1)`);
        expect(help).toEqual([`mixed value=(: foo, "x" :), int n=1`]);
    });

    it("leaves a comment out of the default", () => {
        const { hover } = one(`void g(mapping m = ([\n  "a": 1, // don't "quote\n  "b": /* two */ 2,\n]), int n = 4 / 2) {}\nvoid c() { g(); }\n`, LDMud, "g(");
        expect(hover).toBe(`function void g(mapping m=([ "a": 1, "b": 2, ]), int n=4 / 2)`);
    });

    it("keeps a FluffOS text block's text, on one line", () => {
        const { hover } = one(`void g(string s: (: @TEXT\nline  one\nTEXT\n:), int n: (: 1 :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(");
        expect(hover).toBe(`function void g(string s=@TEXT\\nline  one\\nTEXT, int n=1)`);
    });

    it("leaves an LDMud closure default a closure", () => {
        expect(one(`void g(closure cl = (: 1 :)) {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe("function void g(closure cl=(: 1 :))");
    });

    it("shows whether the prototype or the definition gives it", () => {
        expect(one(`void g(int a, int b = 5);\nvoid g(int a, int b) {}\nvoid c() { g(1); }\n`, LDMud, "g(").hover).toBe("function void g(int a, int b=5)");
        expect(one(`void g(int a, int b);\nvoid g(int a, int b = 5) {}\nvoid c() { g(1); }\n`, LDMud, "g(").hover).toBe("function void g(int a, int b=5)");
        expect(one(`void g(int a, int b: (: 5 :));\nvoid g(int a, int b) {}\nvoid c() { g(1); }\n`, FluffOS, "g(").hover).toBe("function void g(int a, int b=5)");
    });

    it("takes a prototype with unnamed parameters in its stride", () => {
        expect(one(`void g(int, int);\nvoid g(int a, int b = 5) {}\nvoid c() { g(1); }\n`, LDMud, "g(").hover).toBe("function void g(int a, int b=5)");
        expect(one(`void g(int, string);\nvoid c() { g(1, "x"); }\n`, FluffOS, "g(").hover).toMatch(/^function void g\(int \w*, string \w*\)$/);
    });

    it("wins over a documented one", () => {
        expect(one(`/**\n * @param {int} [b=7] - B\n */\nvoid g(int a, int b = 5) {}\nvoid c() { g(1); }\n`, LDMud, "g(").hover).toBe("function void g(int a, int b=5)");
    });

    it("shows a macro by its name", () => {
        const macros = `#define CLASS "tell_player"\n#define TWICE(n) ((n) * 2)\n`;
        expect(one(`${macros}void g(string a = CLASS, int b = TWICE(4)) {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe("function void g(string a=CLASS, int b=TWICE(4))");
        expect(one(`${macros}void g(string a: (: CLASS :), int b: (: TWICE(4) :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe("function void g(string a=CLASS, int b=TWICE(4))");
        expect(one(`${macros}/**\n * @param {string} [a=CLASS]\n * @param {int} [b=TWICE(4)]\n */\nvarargs void g(string a, int b) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe("function varargs void g(string a=CLASS, int b=TWICE(4))");
    });

    it("shows no default for a parameter that comes out of a macro", () => {
        // the parameter has no text of its own at the use site, only the macro's name
        expect(one(`#define ARGS int a = 5, string s = "x"\nvoid g(ARGS) {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe("function void g(int a, string s)");
        expect(one(`#define PROTO void g(int a = 5)\nPROTO {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe("function void g(int a)");
        expect(one(`#define ARG(n, v) int n: (: v :)\nvoid g(ARG(a, 5), ARG(b, 6)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe("function void g(int a, int b)");
    });

    it("keeps a multiplication sign that starts a line", () => {
        expect(one(`void g(int n = 2\n    * 3, int m = 4 *\n    5) {}\nvoid c() { g(); }\n`, LDMud, "g(").hover).toBe("function void g(int n=2 * 3, int m=4 * 5)");
        expect(one(`void g(int n: (: 2\n    * 3 :)) {}\nvoid c() { g(); }\n`, FluffOS, "g(").hover).toBe("function void g(int n=2 * 3)");
    });

    it("reads a default in a header by the driver's rules", () => {
        const header = "void g(string s: (: `http://x  y` :), int n: (: 2\n    * 3 :));\n";
        const files = { "test.c": `#include "/inc.h"\nvoid c() { g(); }\n`, "inc.h": header };
        expect(display(files, FluffOS, "g(").hover).toBe("function void g(string s=`http://x  y`, int n=2 * 3)");
    });

    it("is kept to one line, and cut short when long", () => {
        const { hover } = one(`void g(mapping m = ([\n    "alpha": 1,\n    "beta": 2,\n]), string s = "0123456789012345678901234567890123456789012345678901234567890123456789") {}\nvoid c() { g(); }\n`, LDMud, "g(");
        expect(hover).toBe(`function void g(mapping m=([ "alpha": 1, "beta": 2, ]), string s="01234567890123456789012345678901234567890123456789012345...)`);
    });

    it("shows on an efun (LDMud efun.h: swap(object obj, int flags = 0))", () => {
        expect(one(`void c() { swap(this_object()); }\n`, LDMud, "swap(").hover).toBe("function void swap(object obj, int flags=0)");
    });

    it("shows on a prototype when only the definition gives it", () => {
        const source = `void g(int a, int b);\nvoid g(int a, int b = 5) {}\n`;
        expect(one(source, LDMud, "g(int a, int b);").hover).toBe("function void g(int a, int b=5)");
    });

    it("counts the braces inside a template string's ${...}", () => {
        // the `}` of an array or a block is not the one that ends the `${`
        expect(one("void g(string s: (: `${ ({ 1 })[0]   +  1 }  b` :)) {}\nvoid c() { g(); }\n", FluffOS, "g(").hover)
            .toBe("function void g(string s=`${ ({ 1 })[0] + 1 }  b`)");
        expect(one("void g(string s: (: `${ evaluate(function int () { return 1; })   +  1 }  b` :)) {}\nvoid c() { g(); }\n", FluffOS, "g(").hover)
            .toBe("function void g(string s=`${ evaluate(function int () { return 1; }) + 1 }  b`)");
    });

    it("stays on one line when a call breaks after its (", () => {
        const source = `int f(int x) { return x; }\nvoid g(int n = f(\n    1)) {}\nvoid c() { g(); }\n`;
        expect(one(source, LDMud, "g(").hover).not.toContain("\n");
    });

    it("completes and gives signature help right after FluffOS's colon", () => {
        const text = `void g(int a, string s: (: "x" :)) {}\n`;
        const { ls, abs } = createTestLanguageService({ "test.c": text }, { driverType: FluffOS });
        const afterColon = text.indexOf(":") + 1;
        expect(() => ls.getCompletionsAtPosition(abs("test.c"), afterColon, {})).not.toThrow();
        expect(() => ls.getSignatureHelpItems(abs("test.c"), afterColon, undefined)).not.toThrow();
    });
});
