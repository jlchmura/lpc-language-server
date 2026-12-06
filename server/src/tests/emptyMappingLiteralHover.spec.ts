import { createTestLanguageService, hoverText } from "./harness.js";

/**
 * A `mapping` variable takes the type of what was last assigned to it. An empty `([])` has
 * no keys, so its key type was a union of nothing -- `never` -- and `never` has no text to
 * print: the variable hovered as `([ : mixed ])`.
 */

function hover(source: string, needle: string): string {
    const { ls, fileName } = createTestLanguageService({ "test.c": source });
    return hoverText(ls, fileName, source.indexOf(needle)) ?? "";
}

describe("hover on a mapping holding an empty literal", () => {
    it("reads as mapping for a global", () => {
        const source = `private nosave mapping m = ([]);\nvoid f(string l, mixed d) { m[l] = d; }`;
        expect(hover(source, "m[l]")).toBe("var private nosave  mapping m");
    });

    it("reads as mapping for a local", () => {
        expect(hover(`void f(string l, mixed d) { mapping m = ([]); m[l] = d; }`, "m[l]")).toBe("(local var)  mapping m");
    });

    it("reads as mapping when the literal is assigned later", () => {
        expect(hover(`void f(string l, mixed d) { mapping m; m = ([]); m[l] = d; }`, "m[l]")).toBe("(local var)  mapping m");
    });

    it("still shows what a literal with entries holds", () => {
        expect(hover(`void f(string l) { mapping m = ([ "a": 1 ]); m[l]; }`, "m[l]")).toBe("(local var)  ([ string: int ]) m");
    });

    it("still shows a key type that was written down", () => {
        const source = `void f(string l) { /** @type {([ string: mixed ])} */ mapping m; m[l]; }`;
        expect(hover(source, "m[l]")).toBe("(local var)  ([ string: mixed ]) m");
    });
});
