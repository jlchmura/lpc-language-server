import * as lpc from "./_namespaces/lpc.js";
import { messageLines, createTestProgram } from "./harness.js";

/**
 * FluffOS efuns that arrived or changed shape after the external handle API:
 *
 * - the hook_* efuns (fluffos#1453)
 * - the PCRE2 upgrade (fluffos#1404): pcre_config(), pcre_info(), pcre_convert(), a mapping
 *   of named options wherever the integer flags go, and a template form of pcre_replace()
 * - the promise form of async_db_exec() (fluffos#1444)
 * - promise_info() (fluffos#1530)
 * - update_pluralize() (fluffos#1467), zone_offset() and zone_names() (fluffos#1529)
 */

function diagnosticsFor(source: string, driverType: lpc.LanguageVariant): lpc.Diagnostic[] {
    const { program, sourceFile } = createTestProgram({ "server/src/tests/cases/compiler/__efunSyncProbe.c": source }, { driverType });
    const file = sourceFile();
    return [...file.parseDiagnostics, ...program.getSemanticDiagnostics(file)];
}

function messages(source: string, driverType = lpc.LanguageVariant.FluffOS): string {
    return diagnosticsFor(source, driverType).map(messageLines).join("\n");
}

describe("FluffOS hook efuns (fluffos#1453)", () => {
    it("accepts the attach, inspect and detach lifecycle", () => {
        const source = `
void on_miss(int id, object actor, object caller, object target, string fn, mixed *args, string reason) {}

void test(object owner) {
    int id = hook_attach("call_other:miss", (: on_miss :), ([ "object": this_object() ]), 0);
    int counted = hook_attach("efun:call_out", "count", ([ ]), 0);

    mapping info = hook_query(id);
    mapping *all = hook_list();
    mapping *mine = hook_list(owner);

    hook_detach(id);
}
`;
        expect(messages(source)).toBe("");
    });

    it("lets an around handler proceed with the original or with replaced arguments", () => {
        const source = `
mixed around(int id) {
    if (id) return hook_proceed();
    return hook_proceed(({ 1, 2 }));
}
`;
        expect(messages(source)).toBe("");
    });

    it("types hook_attach as the attachment id", () => {
        const source = `
void test() { string bad = hook_attach("object:create", "count", ([ ]), 0); }
`;
        expect(messages(source)).toContain("Type 'int' is not assignable to type 'string'");
    });

    it("leaves the hook efuns undeclared under LDMud", () => {
        const source = `
void test() { hook_detach(1); }
`;
        expect(messages(source, lpc.LanguageVariant.LDMud)).toContain("hook_detach");
    });
});

describe("FluffOS PCRE2 efuns (fluffos#1404)", () => {
    it("declares pcre_config, pcre_info and pcre_convert", () => {
        const source = `
void test(string pattern) {
    mapping config = pcre_config();
    mapping info = pcre_info(pattern);
    mapping with_bits = pcre_info(pattern, 1 << 16);
    mapping with_names = pcre_info(pattern, ([ "caseless": 1 ]));
    string re = pcre_convert("*.c", ([ "glob": 1 ]));
}
`;
        expect(messages(source)).toBe("");
    });

    it("takes a mapping of named options wherever the integer flags go", () => {
        const source = `
void test(string s, string *lines, string pat) {
    mapping opts = ([ "caseless": 1, "match_limit": 100000 ]);

    int hit = pcre_match(s, pat, opts);
    string *hits = pcre_match(lines, pat, 0, opts);
    mixed *all = pcre_match_all(s, pat, opts);
    string *groups = pcre_extract(s, pat, 1, opts);
    string *plain = pcre_extract(s, pat, opts);
    mixed *assoc = pcre_assoc(s, ({ pat }), ({ 1 }), 0, opts);
    string swapped = pcre_replace(s, pat, ({ "x" }), opts);
}
`;
        expect(messages(source)).toBe("");
    });

    it("keeps the integer flags valid", () => {
        const source = `
void test(string s, string *lines, string pat) {
    int hit = pcre_match(s, pat, 1 << 16);
    string *hits = pcre_match(lines, pat, 0, 1 << 16);
    string swapped = pcre_replace(s, pat, ({ "x" }), 1 << 16);
}
`;
        expect(messages(source)).toBe("");
    });

    it("accepts a replacement template as well as a replacement array", () => {
        const source = `
void test(string s) {
    string all = pcre_replace(s, "(\\\\w+)@(\\\\w+)", "$2 at $1");
    string first = pcre_replace(s, "(\\\\w+)@(\\\\w+)", "$2 at $1", ([ "replace_global": 0 ]));
}
`;
        expect(messages(source)).toBe("");
    });
});

describe("FluffOS async_db_exec promise form (fluffos#1444)", () => {
    it("resolves to a promise when the callback is omitted", () => {
        const source = `
async void test(int handle, string sql) {
    int rows = await async_db_exec(handle, sql);
}
`;
        expect(messages(source)).toBe("");
    });

    it("keeps the classic callback form, with arguments passed through", () => {
        const source = `
void done(int rows, string tag) {}

void test(int handle, string sql) {
    async_db_exec(handle, sql, (: done :), "tag");
}
`;
        expect(messages(source)).toBe("");
    });
});

describe("FluffOS promise_info, update_pluralize and the zone efuns", () => {
    it("types promise_info as an array of entries", () => {
        const source = `
void test() {
    mapping *pending = promise_info();
    int bad = promise_info();
}
`;
        expect(messages(source)).toContain("Type 'mapping*' is not assignable to type 'int'");
    });

    it("accepts all three forms of update_pluralize", () => {
        const source = `
void test() {
    update_pluralize(([ "octopus": "octopodes" ]));
    update_pluralize("octopus", "octopodes");
    update_pluralize("octopus");
}
`;
        expect(messages(source)).toBe("");
    });

    it("declares zone_offset and zone_names", () => {
        const source = `
void test(int when) {
    int offset = zone_offset("Asia/Kolkata", when);
    string *zones = zone_names();
}
`;
        expect(messages(source)).toBe("");
    });

    it("types the optional replace_string arguments as counts", () => {
        const source = `
void test(string s) {
    string all = replace_string(s, "x", "z");
    string some = replace_string(s, "x", "z", 2);
    string range = replace_string(s, "x", "z", 2, 3);
}
`;
        expect(messages(source)).toBe("");
    });
});

describe("FluffOS get_config, typed by the option's number (runtime_config.h)", () => {
    it("is a string for options 0 to 255 and an int for 256 to 511", () => {
        const source = `
#define MAX_ARRAY_SIZE get_config(267)
int grow(int max) { return max; }
void test() {
    string name = get_config(0);
    string last = get_config(255);
    int first = get_config(256);
    int size = grow(MAX_ARRAY_SIZE);
    int end = get_config(511);
}
`;
        expect(messages(source)).toBe("");
    });

    it("rejects the other type for a known option", () => {
        expect(messages(`void test() { int bad = get_config(1); }`)).toContain("Type 'string' is not assignable to type 'int'");
        expect(messages(`void test() { string bad = get_config(268); }`)).toContain("Type 'int' is not assignable to type 'string'");
        expect(messages(`void test() { object bad = get_config(268); }`)).toContain("Type 'int' is not assignable to type 'object'");
        expect(messages(`void test() { float bad = get_config(3); }`)).toContain("Type 'string' is not assignable to type 'float'");
    });

    it("stays string | int when the option isn't a known number", () => {
        expect(messages(`void test(int which) { mixed either = get_config(which); string | int same = get_config(which); }`)).toBe("");
        expect(messages(`void test(int which) { int bad = get_config(which); }`)).toContain("Type 'string | int' is not assignable to type 'int'");
        expect(messages(`void test() { int bad = get_config(512); }`)).toContain("Type 'string | int' is not assignable to type 'int'");
    });
});
