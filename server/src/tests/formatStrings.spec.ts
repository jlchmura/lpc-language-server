import * as lpc from "./_namespaces/lpc.js";
import * as path from "path";
import { message, createTestProgram } from "./harness.js";

/**
 * Format strings the driver raises an error on once a call reaches them. Each driver's
 * grammar is in compiler/formatStrings.ts, taken from its parser: LDMud's efuns.c
 * (sscanf_match_percent) and sprintf.c, FluffOS's interpret.cc (inter_sscanf) and
 * packages/core/sprintf.cc.
 *
 * The LDMud sscanf cases were each run through sscanf on LDMud 3.6.8 with an input that
 * reaches the conversion: the accepted ones match, the rejected ones raise "Bad type".
 */
const VIRTUAL = lpc.normalizeSlashes(path.join(process.cwd(), "server/src/tests/cases/compiler/__format.c"));
const LDMud = lpc.LanguageVariant.LDMud;
const FluffOS = lpc.LanguageVariant.FluffOS;

const formatCodes = [9090, 9091];

function check(source: string, driverType: lpc.LanguageVariant, typeChecking?: "strict" | "driver"): lpc.Diagnostic[] {
    const { program } = createTestProgram({ [VIRTUAL]: source }, { driverType, typeChecking });
    return program.getSemanticDiagnostics(program.getSourceFile(VIRTUAL)!).filter(d => formatCodes.includes(d.code));
}

/** The directive each format diagnostic names, with its code. */
function problems(source: string, driverType: lpc.LanguageVariant): string[] {
    return check(source, driverType).map(d => `${d.code} ${/^'(.*)' in the \w+ format/s.exec(message(d))![1]}`);
}

const sscanf = (format: string, driver: lpc.LanguageVariant) =>
    problems(`void f(string s) { mixed a, b; sscanf(s, ${JSON.stringify(format)}, a, b); }`, driver);
const sprintf = (format: string, driver: lpc.LanguageVariant) =>
    problems(`string f(mixed a, mixed b) { return sprintf(${JSON.stringify(format)}, a, b); }`, driver);

describe("format strings", () => {
    describe("LDMud sscanf", () => {
        it.each(["%d", "%D", "%U", "%s", "%t%d", "%.0t%d", "%+d", "%~d", "%!d", "%5s", "%*s", "%%%d", "%3.1s", "%d %s", "100%%"])(
            "accepts %s", format => {
                expect(sscanf(format, LDMud)).toEqual([]);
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
            ["%(x)", "%("],
            ["%", "%"],
            ["12%", "%"],
            ["%5", "%5"],
        ])("reports %s", (format, directive) => {
            expect(sscanf(format, LDMud)).toEqual([`9090 ${directive}`]);
        });

        it("says what LDMud's sscanf knows", () => {
            const [d] = check(`void f(string s) { mixed a; sscanf(s, "%f", a); }`, LDMud);
            expect(message(d)).toBe(`'%f' in the sscanf format is not supported by LDMud: the call fails at runtime ("Bad type"). LDMud's sscanf knows %d, %D, %U, %s, %t and %%.`);
        });

        it("reports only the first bad conversion", () => {
            expect(sscanf("%f %x", LDMud)).toEqual(["9090 %f"]);
        });
    });

    describe("FluffOS sscanf", () => {
        it.each(["%d", "%x", "%f", "%s", "%*s", "%*d", "%s %s", "%s%d", "%s%%", "%s%(\\d+)", "%(a(b)c)", "%(\\))", "100%%"])(
            "accepts %s", format => {
                expect(sscanf(format, FluffOS)).toEqual([]);
            });

        it.each([
            ["%c", "9090 %c"],
            ["%D", "9090 %D"],
            ["%t", "9090 %t"],
            ["%5s", "9090 %5"],
            ["%+d", "9090 %+"],
            ["%**d", "9090 %**"],
            ["%*", "9090 %*"],
            ["%", "9090 %"],
            ["%s%s", "9091 %s%s"],
            ["%*s%s", "9091 %*s%s"],
            ["%d %s%*s", "9091 %s%*s"],
            ["%(abc", "9091 %(abc"],
        ])("reports %s", (format, expected) => {
            expect(sscanf(format, FluffOS)).toEqual([expected]);
        });

        it("says what FluffOS's sscanf knows", () => {
            const [d] = check(`void f(string s) { mixed a; sscanf(s, "%c", a); }`, FluffOS);
            expect(message(d)).toBe(`'%c' in the sscanf format is not supported by FluffOS: the call fails at runtime ("Bad type"). FluffOS's sscanf knows %d, %x, %f, %s, %(regexp) and %%.`);
        });

        it("gives the driver's message for a trailing %", () => {
            const [d] = check(`void f(string s) { mixed a; sscanf(s, "%d%", a); }`, FluffOS);
            expect(message(d)).toContain(`("Format string cannot end in '%' in sscanf()")`);
        });
    });

    describe("LDMud sprintf", () => {
        it.each([
            "%s", "%d", "%i", "%c", "%o", "%b", "%B", "%x", "%X", "%f", "%F", "%g", "%G", "%e", "%E", "%O", "%Q",
            "%-20s", "%|20s", "%$20s", "%'.'-20s", "%'\\''5s", "%5.2f", "%*s", "%.*s", "%:5s", "%=-20s", "%#-40s",
            "%@s", "%+d", "% d", "%05d", "%-%", "%^RED%^%s", "100%", "100%%",
        ])("accepts %s", format => {
            expect(sprintf(format, LDMud)).toEqual([]);
        });

        it.each([
            ["%u", "9090 %u"],
            ["%ld", "9090 %l"],
            ["%p", "9090 %p"],
            ["%-5", "9090 %-5"],
            ["%5\n", "9090 %5\n"],
            ["%.s", "9091 %.s"],
            ["%:s", "9091 %:s"],
            ["%''s", "9091 %''"],
            ["%'abc", "9091 %'abc"],
        ])("reports %j", (format, expected) => {
            expect(sprintf(format, LDMud)).toEqual([expected]);
        });

        it("names printf when the call is printf", () => {
            const [d] = check(`void f(int n) { printf("%u", n); }`, LDMud);
            expect(message(d)).toBe(`'%u' in the printf format is not supported by LDMud: the call fails at runtime ("Error in format string"). LDMud's printf knows %s, %d, %i, %c, %o, %b, %B, %x, %X, %f, %F, %g, %G, %e, %E, %O, %Q, %^ and %%.`);
        });

        it("quotes the driver for a directive it can't parse", () => {
            const [d] = check(`string f(string s) { return sprintf("%.s", s); }`, LDMud);
            expect(message(d)).toBe(`'%.s' in the sprintf format fails at runtime in LDMud: "Expected precision not found"`);
        });
    });

    describe("FluffOS sprintf", () => {
        it.each([
            "%s", "%d", "%i", "%c", "%o", "%x", "%X", "%f", "%O",
            "%-20s", "%|20s", "%'.'-20s", "%'\\\\'5s", "%5.2f", "%*s", "%.*s", "%:5s", "%=-20s", "%#-40s",
            "%@s", "%+d", "% d", "%05d", "%%^RED%%^%s", "100%%",
        ])("accepts %s", format => {
            expect(sprintf(format, FluffOS)).toEqual([]);
        });

        it.each([
            ["%^RED%^", "9090 %^"],
            ["%e", "9090 %e"],
            ["%g", "9090 %g"],
            ["%Q", "9090 %Q"],
            ["%b", "9090 %b"],
            ["%u", "9090 %u"],
            ["%$20s", "9090 %$"],
            ["%-%", "9090 %-%"],
            ["100%", "9090 %"],
            ["%.s", "9091 %.s"],
            ["%'\\x'5s", "9091 %'\\x"],
        ])("reports %j", (format, expected) => {
            expect(sprintf(format, FluffOS)).toEqual([expected]);
        });
    });

    describe("which calls are checked", () => {
        it("joins literals written side by side or with +", () => {
            expect(problems(`void f(string s) { mixed a, b; sscanf(s, "%s" "%f", a, b); }`, LDMud)).toEqual(["9090 %f"]);
            expect(problems(`string f(int n) { return sprintf("%d" + "%u", n, n); }`, LDMud)).toEqual(["9090 %u"]);
        });

        it("reads a format from a macro", () => {
            expect(problems(`#define FMT "%f"\nvoid f(string s) { mixed a; sscanf(s, FMT, a); }`, LDMud)).toEqual(["9090 %f"]);
        });

        it("checks efun::", () => {
            expect(problems(`string f(int n) { return efun::sprintf("%u", n); }`, LDMud)).toEqual(["9090 %u"]);
        });

        it("leaves a format that is not a constant alone", () => {
            expect(problems(`void f(string s, string fmt) { mixed a; sscanf(s, fmt, a); }`, LDMud)).toEqual([]);
            expect(problems(`string f(int n) { string fmt = "%u"; fmt = "%d"; return sprintf(fmt, n); }`, LDMud)).toEqual([]);
            // A width spliced in at runtime: the joined format is not a constant.
            expect(problems(`string f(int w, string s) { return sprintf("%:-" + (w + 3) + "s", s); }`, FluffOS)).toEqual([]);
            expect(problems(`string f(int w, string s) { return sprintf("%' '" + w + "s", s); }`, LDMud)).toEqual([]);
        });

        it("leaves a spread before the format alone", () => {
            expect(problems(`string f(mixed *args) { return sprintf(args..., "%u"); }`, LDMud)).toEqual([]);
        });

        // The driver fails on these whatever it type checks, so driver mode reports them too,
        // even in a function without a return type, which the driver doesn't type check.
        it.each([
            ["LDMud", LDMud, `f(n) { return sprintf("%u", n); }`],
            ["FluffOS", FluffOS, `f(n) { return sprintf("%u", n); }`],
            ["LDMud weak_types", LDMud, `#pragma weak_types\nf(s) { mixed a; return sscanf(s, "%f", a); }`],
            ["FluffOS sscanf", FluffOS, `f(s) { mixed a; return sscanf(s, "%c", a); }`],
        ])("reports in driver mode: %s", (_name, driver, source) => {
            expect(check(source, driver, "driver")).toHaveLength(1);
        });

        it("leaves a mudlib function with an efun's name alone", () => {
            expect(problems(`int sscanf(string s, string fmt, varargs mixed *a) { return 0; }\nvoid f(string s) { sscanf(s, "%f"); }`, LDMud)).toEqual([]);
            expect(problems(`string sprintf(string fmt, varargs mixed *a) { return fmt; }\nstring f() { return sprintf("%u"); }`, FluffOS)).toEqual([]);
        });
    });
});
