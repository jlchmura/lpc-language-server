// pcre.h

/**
 * pcre_version() - returns the version of the compiled PCRE library used
 *
 * Returns the PCRE2 library version (for example `10.42 2022-12-11`).
 * When the library was built with JIT, the string ends with ` JIT`.
 * For the full capability mapping (Unicode, default limits, JIT target)
 * use pcre_config().
 *
 * @see pcre_assoc, pcre_cache, pcre_config, pcre_extract, pcre_replace
 */
string pcre_version(void);

/**
 * pcre_config() - PCRE2 library capabilities
 *
 * Returns what this driver build's PCRE2 library actually provides:
 *
 * ```
 * version            string   e.g. "10.42 2022-12-11"
 * jit                int      1 if JIT is available
 * jit_target         string   JIT architecture (only when jit is 1)
 * unicode            int      1 if Unicode / UCP support is compiled in
 * unicode_version    string
 * newline            int      default newline convention
 * bsr                int      default \R convention
 * link_size          int
 * match_limit        int      library default
 * depth_limit        int      library default
 * heap_limit         int      library default (when the library reports it)
 * never_backslash_c  int
 * ```
 *
 * Use this to decide at runtime whether JIT or Unicode properties are
 * present. The same information is what pcre_version() compresses into a
 * single string (`"10.42 2022-12-11 JIT"`).
 *
 * **Options on the other pcre_* efuns.** The last argument of
 * pcre_match(), pcre_match_all(), pcre_extract(), pcre_assoc(),
 * pcre_replace(), and pcre_replace_callback() is either the integer bits
 * from `src/include/pcre_flags.h` or a mapping of named PCRE2 options.
 * UTF-8, Unicode properties, and JIT are on by default. Mapping keys:
 *
 * Compile: `caseless`/`i`, `multiline`/`m`, `dotall`/`s`, `ungreedy`/`u`,
 * `extended`/`x`, `extended_more`, `endanchored`, `no_auto_capture`,
 * `firstline`, `dupnames`, `literal`, `dollar_endonly`, `alt_bsux`,
 * `alt_circumflex`, `alt_verbnames`, `allow_empty_class`,
 * `match_unset_backref`, `no_auto_possess`, `no_dotstar_anchor`,
 * `no_start_optimize`, `no_utf_check`, `use_offset_limit`, `ucp`,
 * `no_ucp`.
 *
 * Match: `anchored`/`a`, `notempty`, `notbol`, `noteol`, `partial` /
 * `partial_soft`, `partial_hard`, `notempty_atstart`.
 *
 * Substitute (pcre_replace() string form): `replace_global` (default on),
 * `replace_extended` (default on), `replace_literal`,
 * `replace_replacement_only`, `replace_matched`, `replace_unknown_unset`,
 * `replace_unset_empty`.
 *
 * Limits (ReDoS guards): `match_limit`, `depth_limit`, `heap_limit`,
 * `offset_limit` -- integers. Exceeding a limit is a catchable error.
 *
 * Start position: `offset` (byte offset into the subject).
 *
 * Compile context: `newline` (`cr`/`lf`/`crlf`/`any`/`anycrlf`/`nul`),
 * `bsr` (`unicode`/`anycrlf`), `no_jit`, and `extra_*` (`extra_match_word`,
 * `extra_match_line`, `extra_alt_bsux`, `extra_bad_escape_is_literal`,
 * `extra_escaped_cr_is_lf`, `extra_allow_surrogate_escapes`,
 * `extra_allow_lookaround_bsk`).
 *
 * Not exposed, on purpose: callouts (LPC callbacks during match), DFA
 * matching, and serialized bytecode.
 *
 * Combine leftover int bits with names via `flags`:
 *
 * ```c
 * pcre_match(s, pat, (["caseless": 1, "match_limit": 100000]))
 * pcre_match(s, pat, (["flags": PCRE_I | PCRE_M]))
 * ```
 *
 * Unknown keys error. Integer bits stay valid so existing mudlibs do not
 * have to change.
 *
 * @see pcre_version, pcre_info, pcre_convert, pcre_match, pcre_replace
 */
mapping pcre_config(void);

/**
 * pcre_info() - compiled-pattern metadata
 *
 * Compiles 'pattern' (with the same defaults and options as the other
 * pcre_* efuns) and returns what PCRE2 knows about it:
 *
 * ```
 * captures          int      number of capturing groups
 * names             mapping  group name -> group number
 * minlength         int      minimum subject length that can match
 * max_lookbehind    int
 * backref_max       int
 * match_empty       int      1 if the pattern can match an empty string
 * has_cr_or_lf      int
 * has_backslash_c   int
 * newline           int      newline convention used at compile
 * bsr               int
 * size              int      compiled pattern size in bytes
 * jit               int      1 if JIT code was generated
 * jit_size          int      JIT code size (0 if not JITted)
 * ```
 *
 * The optional second argument is the same int bits or mapping accepted
 * by pcre_match(). Compilation errors are catchable.
 *
 * Unicode properties are on by default: patterns compile with `PCRE2_UCP`,
 * so `\d` matches any Unicode digit and `\w` any letter. Pass `PCRE_NO_UCP`
 * (or `([ "no_ucp": 1 ])`) to get the ASCII-only classes back -- see
 * pcre_match() for the full note.
 *
 * @see pcre_config, pcre_convert, pcre_match
 */
mapping pcre_info(string pattern, void|int|mapping pcre_flags);

/**
 * pcre_convert() - turn a glob or POSIX pattern into a PCRE2 pattern
 *
 * Runs PCRE2's pattern converter and returns a PCRE2 pattern string.
 * 'options' must set exactly one of:
 *
 * ```
 * glob              shell-style glob (*, ?, **, [...])
 * posix_basic       POSIX basic regular expression
 * posix_extended    POSIX extended regular expression
 * ```
 *
 * Optional extra keys: `glob_no_starstar`, `glob_no_wild_separator`,
 * `no_utf_check`.
 *
 * The result is a normal PCRE2 pattern: pass it to pcre_match(),
 * pcre_replace(), etc. UTF-8 conversion is on.
 *
 * ```c
 * string re = pcre_convert("*.c", (["glob": 1]));
 * pcre_match("foo.c", re);
 * ```
 *
 * @see pcre_config, pcre_info, pcre_match
 */
string pcre_convert(string pattern, mapping options);

/**
 * pcre_replace_callback() - replace captured groups using a callback
 *
 * Returns a copy of 'subject' in which each captured group of 'pattern'
 * has been replaced by the value returned from invoking 'fun'.
 *
 * The callback is called once for each capture group in the pattern,
 * left-to-right. Group 0 (the whole match) is never passed. Each
 * invocation receives the text captured by this group, the 0-based index
 * of this capture group (PCRE group 1 -> 0, group 2 -> 1, ...), and any
 * additional arguments supplied at the call site, forwarded verbatim.
 *
 * The callback's return value replaces the captured text in the output.
 * If the callback returns a non-string value (including 0), the original
 * captured text is used unchanged.
 *
 * When 'fun' is a function pointer, no 'ob' argument is supplied. When
 * 'fun' is a string, the next argument must name an object (either an
 * object value or its filename) in which to look up the function.
 *
 * If 'pattern' does not match 'subject', the callback is not invoked and
 * 'subject' is returned unchanged.
 *
 * The optional pcre_flags argument is integer bits from
 * `src/include/pcre_flags.h` or a mapping of named PCRE2 options (see
 * pcre_config()). UTF-8, Unicode properties, and JIT are on by default.
 * When supplied, pcre_flags must be the final argument (int or mapping).
 * Because a trailing int or mapping is always consumed as pcre_flags, an
 * extra argument intended for the callback must not be a bare int or
 * mapping at the tail of the argument list.
 *
 * Unicode properties are on by default: patterns compile with `PCRE2_UCP`,
 * so `\d` matches any Unicode digit and `\w` any letter. Pass `PCRE_NO_UCP`
 * (or `([ "no_ucp": 1 ])`) to get the ASCII-only classes back -- see
 * pcre_match() for the full note.
 *
 * ```c
 * // One match, multiple capture groups; callback fires per group.
 * string label(string found, int group_index) {
 *     return sprintf("[%d:%s]", group_index, found);
 * }
 *
 * string s = pcre_replace_callback("foo-bar-baz",
 *                                  "(\\w+)-(\\w+)-(\\w+)",
 *                                  "label", this_object());
 * // s == "[0:foo]-[1:bar]-[2:baz]"
 * ```
 *
 * @see pcre_assoc, pcre_cache, pcre_config, pcre_extract, pcre_match, pcre_match_all, pcre_replace, pcre_version
 */
string pcre_replace_callback( string subject, string pattern, function fun, mixed extra... );
string pcre_replace_callback( string subject, string pattern, string fun, object | string ob, mixed extra... );

/**
 * pcre_replace()
 *
 * Array form (legacy): replace the capture groups of the first match. The
 * number of subgroups and the size of the replacement array must match.
 *
 * The optional last argument is integer bits from
 * `src/include/pcre_flags.h` or a mapping of named PCRE2 options (see
 * pcre_config()). Defaults to 0. UTF-8, Unicode properties, and JIT are on
 * unless you pass `PCRE_NO_UCP` or `(["no_ucp": 1])`.
 *
 * @see pcre_assoc, pcre_cache, pcre_config, pcre_extract, pcre_replace_callback
 */
string pcre_replace(string input, string pattern, string *replacements, void|int|mapping pcre_flags);

/**
 * pcre_replace()
 *
 * String form (PCRE2 substitute): replace every match using a PCRE2
 * replacement template. `$0` / `$&` is the whole match, `$1`...`$n` are
 * groups, `${name}` is a named group, `$$` is a literal `$`. Extended
 * escapes (`\u` `\l` `\U` `\L` `\E`) are on. Unset or unknown groups
 * become empty strings. Pass `(["replace_global": 0])` for first-match
 * only, or `(["replace_literal": 1])` to treat the template as plain text.
 *
 * The optional last argument is integer bits from
 * `src/include/pcre_flags.h` or a mapping of named PCRE2 options (see
 * pcre_config()). Defaults to 0. UTF-8, Unicode properties, and JIT are on
 * unless you pass `PCRE_NO_UCP` or `(["no_ucp": 1])`.
 *
 * @see pcre_assoc, pcre_cache, pcre_config, pcre_extract, pcre_replace_callback
 */
string pcre_replace(string input, string pattern, string template, void|int|mapping pcre_flags);

/**
 * pcre_match_all() - find all matches
 *
 * Similiar to php preg_match_all, this EFUN returns a array of string arrays,
 * containing all matches and captured groups.
 *
 * Each element of the result describes one match: a string array whose
 * first element is the full matched text and whose remaining elements are
 * that match's captured groups, in order.
 *
 * The optional pcre_flags argument is integer bits from
 * `src/include/pcre_flags.h` or a mapping of named PCRE2 options (see
 * pcre_config()).
 *
 * Unicode properties are on by default: patterns compile with `PCRE2_UCP`,
 * so `\d` matches any Unicode digit and `\w` any letter. Pass `PCRE_NO_UCP`
 * (or `([ "no_ucp": 1 ])`) to get the ASCII-only classes back -- see
 * pcre_match() for the full note.
 *
 */
<string*>* pcre_match_all(string input, string pattern, void|int|mapping pcre_flags);

/**
 * pcre_match() - regular expression handler
 *
 * analog with regexp efun for backwards compatibility reasons but utilizing
 * the PCRE2 library. UTF-8, Unicode properties, and JIT are on by default.
 *
 * When the subject is a single string, returns nonzero if the pattern
 * matches it and zero otherwise. In this form the third argument is
 * treated as pcre_flags.
 *
 * The optional pcre_flags are integer bits from `src/include/pcre_flags.h`
 * or a mapping of named PCRE2 options (see pcre_config()). Defaults to 0.
 *
 * Behavior change: Unicode properties are on by default. Drivers before
 * the PCRE2 upgrade compiled patterns with UTF matching only. Every pcre_*
 * efun now also sets `PCRE2_UCP`, so the character-class escapes resolve
 * against Unicode properties rather than ASCII:
 *
 * - `\d` matches any `Nd` digit, not just `0-9`
 * - `\w` matches any letter (`café`), not just `[A-Za-z0-9_]`
 * - `\s`, `\b` and their negations widen to match
 *
 * Mudlibs that use `\d` or `\w` to *validate* input (numeric IDs, object
 * names, player names) will accept strings they used to reject. Restore
 * the old behavior per call with the `PCRE_NO_UCP` flag bit or the
 * `no_ucp` mapping option:
 *
 * ```c
 * pcre_match(s, "^\\d+$", PCRE_NO_UCP);           // ASCII digits only
 * pcre_match(s, "^\\d+$", ([ "no_ucp": 1 ]));     // same, mapping form
 * ```
 *
 * @see pcre_config, regexp
 */
int pcre_match(string subject, string pattern, void|int|mapping pcre_flags);

/**
 * pcre_match() - regular expression handler
 *
 * analog with regexp efun for backwards compatibility reasons but utilizing
 * the PCRE2 library. UTF-8, Unicode properties, and JIT are on by default.
 *
 * When given an array of lines, returns an array holding those lines which
 * match the pattern. The optional 'flag' argument is a bit field: with bit
 * 2 set, the non-matching lines are returned instead; with bit 1 set, the
 * result is of the form ({ index1 + 1, match1, ..., indexn + 1, matchn })
 * where each index is the position of the following line in 'lines'.
 *
 * For array input, the 3rd argument remains the legacy flag (or a mapping
 * of flags) and pcre_flags is the 4th argument. The optional pcre_flags
 * are integer bits from `src/include/pcre_flags.h` or a mapping of named
 * PCRE2 options (see pcre_config()). Defaults to 0.
 *
 * Unicode properties are on by default: `\d`, `\w`, `\s` and `\b` resolve
 * against Unicode properties rather than ASCII. Restore the old behavior
 * per call with the `PCRE_NO_UCP` flag bit or the `no_ucp` mapping option.
 *
 * @see pcre_config, regexp
 */
string *pcre_match(string *lines, string pattern, void|int|mapping flag, void|int|mapping pcre_flags);

/**
 * pcre_extract() - extract matching parts
 *
 * Returns an array of captured groups specified in pattern.
 *
 * The optional third argument 'include_named' defaults to 0. When
 * non-zero, the return array always gets one extra element appended at
 * the end: a mapping from group name to the captured string. If the
 * pattern has no named groups (or none participated), the mapping is
 * empty; otherwise only participating named groups are present.
 *
 * The optional fourth argument 'pcre_flags' is integer bits from
 * `src/include/pcre_flags.h` or a mapping of named PCRE2 options (see
 * pcre_config()). A mapping as the third argument is treated as flags
 * with 'include_named' left off. Defaults to 0.
 *
 * Example (named groups):
 *
 * ```c
 * ({"alpha", "99", (["word": "alpha", "num": "99"])})
 * ```
 *
 * Unicode properties are on by default: patterns compile with `PCRE2_UCP`,
 * so `\d` matches any Unicode digit and `\w` any letter. Pass `PCRE_NO_UCP`
 * (or `([ "no_ucp": 1 ])`) to get the ASCII-only classes back -- see
 * pcre_match() for the full note.
 *
 * @see pcre_version, pcre_replace
 */
string *pcre_extract(string input, string pattern, void|int|mapping include_named, void|int|mapping pcre_flags);

/**
 * pcre_cache() - return content of the pcre cache
 *
 * returns content of the pcre cache (not all that useful).
 *
 * @see pcre_config, pcre_extract, pcre_version, pcre_replace
 */
mapping pcre_cache(void);

/**
 * pcre_assoc() - A regular pattern substring extractor
 *
 * analog with reg_assoc efun for backwards compatibility reasons but utilizing
 * the PCRE2 library.
 *
 * The optional pcre_flags are integer bits from `src/include/pcre_flags.h`
 * or a mapping of named PCRE2 options (see pcre_config()). Defaults to 0.
 *
 * Unicode properties are on by default: patterns compile with `PCRE2_UCP`,
 * so `\d` matches any Unicode digit and `\w` any letter. Pass `PCRE_NO_UCP`
 * (or `([ "no_ucp": 1 ])`) to get the ASCII-only classes back -- see
 * pcre_match() for the full note.
 *
 * @see pcre_config, reg_assoc
 */
varargs mixed *pcre_assoc(string input, string *patterns,
    mixed *token_aray,
    mixed default_value, int | mapping pcre_flags);
