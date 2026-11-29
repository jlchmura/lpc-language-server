import { LanguageVariant } from "./_namespaces/lpc.js";

/**
 * What one driver's sscanf or sprintf accepts in a format string. Both drivers compile any
 * format, then raise a runtime error once a call reaches a directive they don't know. The
 * tables below come from the drivers' own parsers:
 *
 * - LDMud sscanf: efuns.c `sscanf_match_percent`, "Bad type : '%f' in sscanf fmt string."
 * - LDMud sprintf/printf: sprintf.c `string_print_formatted`, "Error in format string."
 * - FluffOS sscanf: interpret.cc `inter_sscanf`, "Bad type : '%c' in sscanf() format string"
 * - FluffOS sprintf/printf: packages/core/sprintf.cc `string_print_formatted`, "Error in format string."
 *
 * Every grammar takes `%%` as a literal `%`.
 */
export interface FormatGrammar {
    /** Characters allowed between the `%` and the conversion, any number of them in any order. */
    readonly modifiers: string;
    /** At most one of these, straight after the `%`, before any modifier (FluffOS sscanf's `*`). */
    readonly prefix?: string;
    /** The conversion characters. */
    readonly conversions: string;
    /** The driver's error for a conversion it doesn't know, or for a format that ends before one. */
    readonly unknownConversionError: string;
    /**
     * The driver's error for a `%` that is the last character of the format; when omitted that
     * `%` is a literal (LDMud's sprintf).
     */
    readonly trailingPercentError?: string;
    /** Characters that make `%c` a literal `%c` (LDMud's sprintf passes `%^` through). */
    readonly passThrough?: string;
    /**
     * sprintf's `'pad'` strings. A backslash escapes the next character; FluffOS allows only
     * `\\` and `\'` there, which {@link padEscapes} lists.
     */
    readonly padStrings?: boolean;
    readonly padEscapes?: string;
    /** Modifiers that need a number or `*` after them before the conversion (sprintf's `.` and `:`). */
    readonly precisionMarkers?: string;
    /** FluffOS sscanf's `%(regexp)`, which runs to the `)` that balances it. */
    readonly regexpConversion?: boolean;
    /** FluffOS sscanf refuses a `%s` directly followed by another `%s`: this is its error. */
    readonly adjacentStringsError?: string;
}

/** The first directive in a format that the driver fails on. */
export interface FormatStringProblem {
    /** The directive as written, from its `%` up to the character the driver fails on. */
    readonly directive: string;
    /** The driver's runtime error. */
    readonly driverError: string;
    /** The conversion itself is unknown or missing, rather than some other part of the directive. */
    readonly unknownConversion: boolean;
}

const unexpectedEndOfFormat = "Unexpected end of format string";
const nullPadString = "Null pad string specified";
const expectedPrecision = "Expected precision not found";

const ldmudSscanf: FormatGrammar = {
    modifiers: "+!~*.0123456789",
    conversions: "dDUst",
    unknownConversionError: "Bad type",
    // sscanf_match_percent reads the NUL after a trailing `%`, which hits its `default:`.
    trailingPercentError: "Bad type",
};

const fluffosSscanf: FormatGrammar = {
    modifiers: "",
    prefix: "*",
    conversions: "dxfs",
    regexpConversion: true,
    unknownConversionError: "Bad type",
    trailingPercentError: "Format string cannot end in '%' in sscanf()",
    adjacentStringsError: "Illegal to have 2 adjacent %s's in format string in sscanf()",
};

const ldmudSprintf: FormatGrammar = {
    modifiers: " +-|$@=#.:0123456789*",
    // `%` inside a directive (`%-%`) is INFO_T_NULL: it prints a `%` and logs, but is no error.
    conversions: "sdicobBxXfFgGeEOQ%",
    passThrough: "^",
    padStrings: true,
    precisionMarkers: ".:",
    unknownConversionError: "Error in format string",
};

const fluffosSprintf: FormatGrammar = {
    modifiers: " +-|@=#.:0123456789*",
    conversions: "sdicoxXfO",
    padStrings: true,
    padEscapes: "\\'",
    precisionMarkers: ".:",
    unknownConversionError: "Error in format string",
    // A trailing `%` starts a directive that has no conversion: INFO_T_ERROR.
    trailingPercentError: "Error in format string",
};

/** An efun whose format argument is checked, and the grammar family it uses. */
interface FormatEfun {
    readonly formatArgumentIndex: number;
    readonly family: "sscanf" | "sprintf";
}

const formatEfuns: ReadonlyMap<string, FormatEfun> = new Map([
    ["sscanf", { formatArgumentIndex: 1, family: "sscanf" }],
    ["sprintf", { formatArgumentIndex: 0, family: "sprintf" }],
    ["printf", { formatArgumentIndex: 0, family: "sprintf" }],
]);

const grammars: Partial<Record<LanguageVariant, Record<FormatEfun["family"], FormatGrammar>>> = {
    [LanguageVariant.LDMud]: { sscanf: ldmudSscanf, sprintf: ldmudSprintf },
    [LanguageVariant.FluffOS]: { sscanf: fluffosSscanf, sprintf: fluffosSprintf },
};

/** The format argument and grammar for a call to efun `name` under `variant`, if it has one. */
export function getFormatEfun(variant: LanguageVariant, name: string): { formatArgumentIndex: number; grammar: FormatGrammar } | undefined {
    const efun = formatEfuns.get(name);
    const grammar = efun && grammars[variant]?.[efun.family];
    return grammar && { formatArgumentIndex: efun.formatArgumentIndex, grammar };
}

/** The conversions a grammar knows, for a message: `%d, %s and %%`. */
export function describeFormatConversions(grammar: FormatGrammar): string {
    const known = [...grammar.conversions].filter(c => c !== "%").map(c => "%" + c);
    if (grammar.regexpConversion) known.push("%(regexp)");
    if (grammar.passThrough) known.push(...[...grammar.passThrough].map(c => "%" + c));
    known.push("%%");
    return known.slice(0, -1).join(", ") + " and " + known[known.length - 1];
}

const isDigit = (c: string) => c >= "0" && c <= "9";

/** The first directive of `format` the driver raises an error on, walking it as the driver does. */
export function findFormatStringProblem(grammar: FormatGrammar, format: string): FormatStringProblem | undefined {
    const unknown = (start: number, end: number, error = grammar.unknownConversionError): FormatStringProblem =>
        ({ directive: format.slice(start, end), driverError: error, unknownConversion: true });
    const other = (start: number, end: number, error: string): FormatStringProblem =>
        ({ directive: format.slice(start, end), driverError: error, unknownConversion: false });

    /** Where the last `%s` directive ended, and where it started. */
    let stringEnd = -1;
    let stringStart = -1;

    for (let i = format.indexOf("%"); i >= 0; i = format.indexOf("%", i)) {
        const start = i;
        const next = format[i + 1];
        if (next === "%" || (next !== undefined && grammar.passThrough?.includes(next))) {
            i += 2;
            continue;
        }
        if (next === undefined) {
            return grammar.trailingPercentError === undefined ? undefined : unknown(start, start + 1, grammar.trailingPercentError);
        }

        let j = i + 1;
        if (grammar.prefix?.includes(format[j])) j++;

        let precisionPending = false;
        let conversion: string | undefined;
        while (conversion === undefined) {
            const c = format[j];
            if (c === undefined) return unknown(start, j);

            if (grammar.modifiers.includes(c)) {
                if (grammar.precisionMarkers?.includes(c)) precisionPending = true;
                else if (isDigit(c) || c === "*") precisionPending = false;
                j++;
                continue;
            }

            if (c === "'" && grammar.padStrings) {
                let k = j + 1;
                for (; k < format.length && format[k] !== "'"; k++) {
                    if (format[k] !== "\\") continue;
                    if (k + 1 >= format.length) return other(start, format.length, unexpectedEndOfFormat);
                    if (grammar.padEscapes && !grammar.padEscapes.includes(format[k + 1])) {
                        return other(start, k + 2, "padding string '\\' must be followed by another '\\' or single quote");
                    }
                    k++;
                }
                if (k >= format.length) return other(start, format.length, unexpectedEndOfFormat);
                if (k === j + 1) return other(start, k + 1, nullPadString);
                j = k + 1;
                continue;
            }

            if (c === "(" && grammar.regexpConversion) {
                let depth = 1;
                let k = j + 1;
                for (; k < format.length; k++) {
                    const r = format[k];
                    if (r === "\\") k++;
                    else if (r === "(") depth++;
                    else if (r === ")" && --depth === 0) break;
                }
                if (k >= format.length) return other(start, format.length, "Bad regexp format");
                conversion = c;
                j = k;
                break;
            }

            if (!grammar.conversions.includes(c)) return unknown(start, j + 1);
            conversion = c;
        }

        if (precisionPending) return other(start, j + 1, expectedPrecision);

        if (conversion === "s" && grammar.adjacentStringsError) {
            if (start === stringEnd) return other(stringStart, j + 1, grammar.adjacentStringsError);
            stringStart = start;
            stringEnd = j + 1;
        }
        i = j + 1;
    }
    return undefined;
}
