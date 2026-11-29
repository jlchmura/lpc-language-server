import * as lpc from "./_namespaces/lpc.js";
import * as path from "path";
import { message, createTestProgram } from "./harness.js";

/**
 * LDMud's sscanf knows %d, %D, %U, %s and %t (with `+ ! ~ * .` and a field size) and the
 * literal %%; any other conversion compiles and then fails at runtime with
 * "Bad type : '%f' in sscanf fmt string." (efuns.c, sscanf_match_percent).
 *
 * Every format below was run through sscanf on LDMud 3.6.8: the accepted ones match, the
 * rejected ones raise "Bad type". FluffOS has %f, %x and %c, so it is not checked there.
 */
const VIRTUAL = lpc.normalizeSlashes(path.join(process.cwd(), "server/src/tests/cases/compiler/__sscanf.c"));

function check(source: string, driverType = lpc.LanguageVariant.LDMud): string[] {
    const { program } = createTestProgram({ [VIRTUAL]: source }, { driverType });
    return program.getSemanticDiagnostics(program.getSourceFile(VIRTUAL)!).map(message);
}

const sscanfErrors = (format: string, driverType?: lpc.LanguageVariant) =>
    check(`void f(string s) { mixed a, b; sscanf(s, ${JSON.stringify(format)}, a, b); }`, driverType)
        .filter(m => m.includes("sscanf format"));

describe("LDMud sscanf format", () => {
    it.each(["%d", "%D", "%U", "%s", "%t%d", "%.0t%d", "%+d", "%~d", "%!d", "%5s", "%*s", "%%%d", "%3.1s", "%d %s", "100%%"])(
        "accepts %s", format => {
            expect(sscanfErrors(format)).toEqual([]);
        });

    it.each([
        ["%f", "%f"],
        ["%x", "%x"],
        ["%c", "%c"],
        ["%i", "%i"],
        ["%u", "%u"],
        ["%F", "%F"],
        ["%-5s", "%-"],
        ["%+f", "%+f"],
        ["%~x", "%~x"],
        ["%.2f", "%.2f"],
        [":%s:%d:%f:", "%f"],
        ["%%%f", "%f"],
        ["%", "%"],
        ["12%", "%"],
    ])("reports %s", (format, directive) => {
        expect(sscanfErrors(format)).toEqual([
            `'${directive}' in an sscanf format is not supported by LDMud: the call fails at runtime ("Bad type"). LDMud's sscanf knows %d, %D, %U, %s, %t and %%.`,
        ]);
    });

    it("reports only the first bad conversion", () => {
        expect(sscanfErrors("%f %x")).toHaveLength(1);
    });

    it("leaves FluffOS alone, which has %f", () => {
        expect(sscanfErrors("%f", lpc.LanguageVariant.FluffOS)).toEqual([]);
    });

    it("leaves a format that is not a literal alone", () => {
        const diagnostics = check(`void f(string s, string fmt) { mixed a; sscanf(s, fmt, a); }`)
            .filter(m => m.includes("sscanf format"));
        expect(diagnostics).toEqual([]);
    });

    it("leaves a mudlib function named sscanf alone", () => {
        const diagnostics = check(`int sscanf(string s, string fmt, varargs mixed *a) { return 0; }\nvoid f(string s) { sscanf(s, "%f"); }`)
            .filter(m => m.includes("sscanf format"));
        expect(diagnostics).toEqual([]);
    });
});
