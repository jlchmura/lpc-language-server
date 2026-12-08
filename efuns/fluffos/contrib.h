// contrib.h

/**
 * zonetime - returns ctime(int) for timezone string
 *
 * returns ctime(int) for timezone string.
 *
 */
string zonetime(string timezone, int timestamp);

/**
 * zone_offset() - a timezone's offset from UTC at a given time
 *
 * Returns the number of seconds 'timezone' is ahead of UTC at
 * 'timestamp'. Zones east of UTC are positive and zones west of it are
 * negative. Daylight saving time is included, so the same zone can
 * return different offsets for different timestamps.
 *
 * 'timezone' is a name from the system's zone database, such as
 * "Asia/Kolkata", or any other value the system accepts in the TZ
 * environment variable. 'timestamp' is in seconds since the epoch, as
 * returned by time().
 *
 * ```c
 * zone_offset("Asia/Kolkata", 1640995200)      // 19800  (+05:30)
 * zone_offset("America/New_York", 1640995200)  // -18000 (-05:00)
 * zone_offset("America/New_York", 1656633600)  // -14400 (-04:00, DST)
 * zone_offset("UTC", 1640995200)               // 0
 * ```
 *
 * Adding the result to 'timestamp' gives a value that reads as the
 * zone's local time when it is formatted as UTC.
 *
 * UNKNOWN ZONES AND TIMES
 *
 * A name the system does not recognize is not an error. Linux treats
 * it as UTC and the result is 0, so a misspelled name such as
 * "Asia/Kolkatta" returns 0 without complaint. Check a name against
 * zone_names() to tell the two cases apart.
 *
 * A 'timestamp' the system's C library cannot convert raises an error.
 * Which timestamps those are depends on the system: Windows rejects
 * times before 1970, where Linux accepts them.
 *
 * SYSTEMS WITHOUT ZONE DATA
 *
 * The offset comes from the system's zone database. Where that database
 * is missing, zone names are not recognized and the result does not
 * describe the named zone:
 *
 * - On Linux systems with no zone database installed (such as an Alpine
 * image without the tzdata package), every named zone is treated as
 * UTC and the result is 0.
 * - On Windows there is no zone database. Only POSIX-style values such
 * as "EST5EDT" give a meaningful result. A zone name such as
 * "Asia/Kolkata" returns 0 for a winter timestamp and 3600 for a
 * summer one, whatever the zone.
 * - In the WebAssembly build, the zone argument is ignored. The result
 * is the offset of the host's local timezone for every zone,
 * including "UTC".
 *
 * zone_names() returns an empty array on these systems, which a mudlib
 * can use to detect them.
 *
 * @see zone_names, zonetime, is_daylight_savings_time, time
 */
int zone_offset(string timezone, int timestamp);

/**
 * zone_names() - list the timezone names the system knows
 *
 * Returns the name of every timezone in the system's zone database, in
 * sorted order. Each name can be passed to zone_offset(), zonetime() and
 * is_daylight_savings_time().
 *
 * The list is everything the system holds:
 *
 * - region names such as "America/New_York" and
 * "America/Argentina/Buenos_Aires";
 * - alias names such as "Asia/Calcutta", which the database keeps for
 * zones that have been renamed;
 * - single-word names such as "UTC", "GMT" and "EST5EDT", and the fixed
 * offsets under "Etc/".
 *
 * A mudlib that wants only the region names can filter the result:
 *
 * ```c
 * string *regions = filter(zone_names(), (: strsrch($1, "/") != -1 :));
 * ```
 *
 * The names are read from the directory named by the TZDIR environment
 * variable, or from /usr/share/zoneinfo when TZDIR is not set. The
 * result has at most `maximum array size` elements.
 *
 * Entries that cannot be read, such as a broken link, are left out; the
 * rest of the list is still returned.
 *
 * SYSTEMS WITHOUT ZONE DATA
 *
 * Returns an empty array when the system has no zone database. This is
 * the case on Windows, in the WebAssembly build, and on Linux systems
 * where the database is not installed (such as an Alpine image without
 * the tzdata package).
 *
 * @see zone_offset, zonetime, is_daylight_savings_time
 */
string *zone_names();

/**
 * variables - returns array of global variable names
 *
 * int == 0:
 * returns array of global variable names
 *
 * int != 0
 * returns array of arrays of variable name & type
 * @param {object} ob - object to query
 * @param {int} flag (optional) defaults to 0
 */
mixed *variables(object ob, void|int flag);

/**
 * upper_case() - returns a string with every letter supplied in the source
capitalised.
 *
 * Returns a new string with every character in <text> converted to upper case.
 *
 * string text = upper_case( "I like cheese." ) ; // "I LIKE CHEESE."
 *
 */
string upper_case(string text);

/**
 * test_load - test if a file is loadable
 *
 * Tests if a file is loadable. Will return 1 if a file is loadable,
 * otherwise 0. If a file attempting to be loaded contains errors,
 * they will be reported, in which case, you may need to wrap the
 * function call in a catch statement to retrieve the 0 result.
 *
 */
int test_load( string filename );

/**
 * terminal_colour() - return a wrapped and indented string where the driver
substitutes %^KEY%^ in the string with the matching VALUE of KEY in the
supplied mapping.
 *
 * string: to be parsed for '%^KEY%^' sequences
 * mapping: 'KEY:value' pairs
 * 1st int: wrap after int printed symbols
 * if int < 0 fillout lines with blank's
 *
 * wrap = 4:
 * '12\n345'
 * wrap = -4:
 * '12 \n345 '
 *
 * minwrap: 2
 *
 * 2nd int: indent by int blanks
 * maxindent: wrap-2
 *
 * returns wrapped and indented string with each '%^KEY%^' replaced by KEY's value
 * or original string if no '%^KEY%^' sequence is found
 * (shouldn't it at least be wrapped and indented?)
 *
 */
string terminal_colour(string str, mapping colours, int | void wrap, int | void indent);

/**
 * string_difference - return levenshtein difference
 *
 * returns levenshtein difference
 *
 */
int string_difference(string str1, string str2);

/**
 * store_variable - store a value in an object's global variable
 *
 * This efun stores the value in the global variable variable_name in `ob`.
 *
 * `variable_name` is name of the global variable.
 * `value` is the data to be stored in the global variable.
 * `ob` defaults to this_object() if not specified.
 *
 * If `ob` is not specified, then `variable_name` can be any global variable
 * in the inheritance hierarchy, regardless of scope.  If `ob` is specified,
 * then `variable_name` must be public scope.
 *
 * This is a potential security hazard and, therefore, you may wish to overload
 * this function to perform security checks.
 *
 * store_variable( "weight", 150, this_player() ) ;
 *
 */
void store_variable(string variable_name, mixed value, void|object ob);

/**
 * store_class_member
 *
 * Store <value> in the <class_element>th member of an <instantiated_class>.
 *
 * Returns an updated version of the <instantiated_class>.
 *
 * class person {
 * string name ;
 * int age ;
 * string city ;
 * }
 *
 * void fun()
 * {
 * class person me = new(class person) ;
 *
 * me->name = "Foo" ;
 * me->age = 42 ;
 * me->city = "Fooville" ;
 *
 * write( sprintf("%O\n", me) ) ;
 *
 * // Result:
 * // CLASS( 3 elements
 * //   "Foo",
 * //   42,
 * //   "Fooville"
 * //  )
 *
 * me = store_class_member( me, 1, 43 ) ;
 *
 * write( sprintf("%O\n", me) ) ;
 *
 * // Result:
 * // CLASS( 3 elements
 * //   "Foo",
 * //   43,
 * //   "Fooville"
 * //  )
 * }
 *
 */
mixed store_class_member(mixed instantiated_class, int class_element, mixed value);

/**
 * shuffle
 *
 * randomly reorders the elements of the given array (changes original!!!)
 *
 * @template T
 * @param {T*} arr The array to shuffle
 * @returns {T*} The shuffled array
 */
mixed *shuffle(mixed *arr);

/**
 * set_os_env() - set or unset an OS environment variable (allow-listed)
 *
 * Sets the operating-system environment variable <name> to <value>, or
 * unsets it when 'value' is omitted. Returns 1 on success, 0 on an
 * operating-system level failure.
 *
 * Writes are denied unless <name> appears in the runtime config option
 * "writable os environment variables" (colon-separated, empty by
 * default). Writable names are implicitly readable via get_os_env().
 *
 */
int set_os_env(string name, void|string value);

/**
 *
 *
 *
 *
 */


/**
 * send_nullbyte - sends '\0' to interactive
 *
 * sends '\0' to interactive, returns -2 in case of error 1 otherwise
 *
 */
int send_nullbyte(object interactive);

/**
 * roll_MdN() - dice roll generator where you specify the number of dice and
the number of sides to each die, with bonus if supplied.
 *
 * rolls `sides`-sided die `rolls` number of times and returns the sum
 * of all rolls
 *
 * if `bonus` is supplied, will add the bonus and return the result.
 *
 * // roll a 1d4
 * roll_MdN(1, 4)
 *
 * // roll 2d6
 * roll_MdN(2, 6)
 *
 * // roll 1d10 and add 15
 * roll_MdN(1, 10, 15)
 * @param {int} rolls - number of dice
 * @param {int} sides - number of sides on each die
 * @param {int} bonus - (optional) bonus to add to the roll, defaults to 0
 */
int roll_MdN(int rolls, int sides, void|int bonus);

/**
 * restore_from_string() - like restore_object(), but restores variables from
a string where the string is in the same format as from restore_object()
 *
 * uses string as restore_object uses file meaning of int the same
 * @param {string} str - string to restore from
 * @param {int} flag - (optional) defaults to 0
 */
void restore_from_string(string str, void|int flag);

/**
 * replaceable - check if object is replaceable
 *
 * string *func defaults to ({ "create", "__INIT" }) and contains a list of
 * functions which may be ignored for checking
 *
 * checks if object defines any functions itself (beside create)
 *
 * returns 1 if no and object is not simul_efun object and not ???
 * 0 otherwise
 *
 */
int replaceable(object ob, void | string *func);

/**
 * repeat_string() - repeat a string a certain number of times.
 *
 * returns a new string
 *
 * - repeats <= 0: ""
 * - repeats > 0 original string repeated either int times or the maximum
 * number of times without getting greater than the maximum string length
 *
 * maxstrlen = 5:
 * repeat_string("ab", 3) = "abab"
 *
 * maxstrlen >=6:
 * repeat_string("ab", 3) = "ababab"
 *
 */
string repeat_string(string str, int repeats);

/**
 * remove_shadow() - remove all shadows from the specified object, or remove
a specified shadow from another object. does not destruct the shadow.
 *
 * ob defaults to this_object()
 * returns 0 if object is either destroyed or is no shadow and isn't shadowed
 * returns 1 otherwise
 *
 * ob <- shadow1 <- shadow2
 *
 * remove(shadow2): ob <- shadow1 shadow2
 * remove(shadow1): ob <- shadow2 shadow1
 * remove(ob): shadow1 <- shadow2 ob
 *
 * #ifndef NO_SHADOWS
 *
 */
int remove_shadow(object ob);

/**
 * remove_interactive - removes the interactive object
 *
 * If the argument object is interactive and not destructed, cause it to be
 * disconnected and lose interactive status. Returns 1 when the operation is
 * successful.
 *
 * This function requires PACKAGE_CONTRIB to be defined in the options file.
 *
 */
int remove_interactive(object interactive);

/**
 * remove_get_char() - cancels active input_to
 *
 * cancels active input_to
 * set's interactive->carryover = NULL
 * set's interactive->num_carry = 0
 *
 * returns -3 if argument missing
 * -2 if object destroyed or not interactive
 * -1 if no input_to active
 * 1 otherwise
 *
 */
int remove_get_char(object interactive);

/**
 * remove_charmode() - switches interactive object into linemode
 *
 * switches interactive object into linemode: the client is told to stop
 * sending one keystroke at a time (telnet), and input already typed ahead
 * is kept and read as line input from then on (a backspace in it erases
 * the character before it, as it would have in line mode). If a whole
 * line is already waiting, it is processed next -- as a command, or by a
 * pending input_to()/get_char() callback, like any line typed.
 *
 * returns -1 if argument missing
 * -2 in case of error (object destroyed or not interactive)
 * current input_to flags with char_mode unset
 *
 */
int remove_charmode(object interactive);

/**
 * real_time
 *
 * returns local server time
 *
 */
int real_time();

/**
 * query_replaced_program
 *
 * obiect defaults to this_object()
 *
 * if object called replace_program this function returns the path to the object
 * it was replaced with
 *
 */
string query_replaced_program(void | object ob);

/**
 * query_num
 *
 * Warning: English only!!!
 *
 * Converts `num` into a string representation. If `many` is greater than 0
 * and `num` is greater than `many`, the resulting string is "many".
 *
 * Any `num` greater than 99,999 is always "many", the same for any `num` less
 * than 0.
 * @param {int} num - number to convert
 * @param {int} many - (optional) defaults to 0
 */
varargs string query_num(int num, int many);

/**
 * query_notify_fail
 *
 * returns current notify_fail setting (funcp or string)
 * #ifndef NO_ADD_ACTION
 *
 * @returns {string|function} The current notify_fail setting, which is
 * either a string or a function pointer depending on how it was set.
 */
string|function query_notify_fail();

/**
 * query_ip_port - returns local_port of connection
 *
 * object defaults to this_player()
 *
 * returns local_port of connection or 0 if object not interactive
 *
 */
int query_ip_port(void | object ob);

/**
 * query_charmode
 *
 * returns -1 if argument missing
 * -2 in case of error (object destroyed or not interactive)
 * 0 if interactive object is in line mode
 * !0 otherwise (actual value depends on compile time define)
 *
 */
int query_charmode(object interactive);

/**
 * program_info
 *
 * object defaults to ALL objects
 *
 * returns mapping consinsting of:
 *
 * - header size : int
 * - code size : int
 * - function size : int
 * - var size : int
 * - class size : int
 * - inherit size : int
 * - saved type size : int
 * - total size : int
 *
 */
mapping program_info(void | object ob);

/**
 * pluralize - return plural form
 *
 * for english only!
 *
 * returns plural form:
 * 'a red house' -> 'red houses'
 * 'a sack of rice' -> 'sacks of rice'
 *
 * Only the last word before any " of " is pluralized. It is checked
 * against a table of exceptions (child -> children, sheep -> sheep, ...)
 * before the general suffix rules apply. The mudlib can add to or override
 * that table with update_pluralize().
 *
 * A last word of one letter is treated as a letter or a label and takes
 * 's, whatever its case: "rune f" -> "rune f's", "vitamin C" ->
 * "vitamin C's". An entry in the exception table for that letter takes
 * precedence.
 *
 * @see query_num, update_pluralize
 */
string pluralize(string str);

/**
 * update_pluralize() - add, replace or remove exceptions used by pluralize()
 *
 * pluralize() checks the last word of its argument against a table of
 * exceptions before it falls back to its suffix rules ("-y" -> "-ies",
 * "-us" -> "-i", and so on). The table always holds the driver's built-in
 * exceptions (child -> children, goose -> geese, sheep -> sheep, ...).
 * update_pluralize() adds entries to it from LPC.
 *
 * The entries added from LPC are kept as a separate layer on top of the
 * built-ins. An LPC entry for a word that also has a built-in entry wins,
 * and removing that LPC entry brings the built-in back.
 *
 * - `update_pluralize(mapping words)` replaces the whole LPC layer with
 * the mapping's word : plural pairs. Every key and value must be a string.
 * `update_pluralize(([]))` removes every LPC entry and leaves only the
 * built-ins.
 * - `update_pluralize(string word, string plural)` adds one entry, or
 * replaces the LPC entry for that word.
 * - `update_pluralize(string word)` removes the LPC entry for that word.
 * Removing a word that has no LPC entry does nothing.
 *
 * Words are matched ASCII case-insensitively: A-Z are lowercased before a
 * word is stored or looked up, and other bytes, including non-ASCII
 * letters, are compared as they are. Plurals are lowercased the same way.
 * The word and its plural are each at most 64 bytes, and the word cannot
 * contain a space: pluralize() only looks up the part after the last
 * space, so a word with one in it could never match. An empty word or
 * plural is an error, and so is a mapping with two keys that lowercase to
 * the same word but give different plurals.
 *
 * An entry is stored as "drop this many bytes from the end, then append
 * these", worked out from the longest prefix the word and its plural
 * share. octopus -> octopodes shares "octop", so it is stored as "drop 2,
 * append 'odes'". pluralize() applies that to the word as the caller wrote
 * it, so the caller's capitalization of the shared part survives:
 *
 * ```c
 * update_pluralize("octopus", "octopodes");
 * pluralize("Octopus");                  // "Octopodes"
 * pluralize("a large octopus of doom");  // "large octopodes of doom"
 * ```
 *
 * Every call is first passed to the master apply valid_pluralize(). If it
 * denies the call, or the master does not define it, update_pluralize()
 * raises an error and the table is unchanged. A mapping argument is read
 * after valid_pluralize() returns, so changes the master makes to it are
 * what get stored. If any entry is invalid, the call raises an error and
 * the LPC layer is left as it was.
 *
 * Every pluralize() call uses the same table, including calls that
 * conjugate a verb (smile -> smiles), so an entry applies to verbs as well
 * as nouns. A word that is both gets one answer for both: adding
 * cow -> kine for cattle also turns the verb "cow" (to intimidate) into
 * "kine". The built-in table already has such words: die -> dice,
 * foot -> feet, index -> indices, staff -> staves, and fish -> fish.
 *
 * The table lives in driver memory and is shared by every object. The
 * entries added from LPC are gone after the driver restarts, so a mudlib
 * that uses them adds them again during boot, for example from the master
 * object's create().
 *
 * @see pluralize
 */
void update_pluralize(mapping words);
void update_pluralize(string word, string plural);
void update_pluralize(string word);

/**
 * num_classes - returns the number of classes used by object
 *
 * returns the number of classes used by object
 *
 */
int num_classes(object ob);

/**
 * network_stats
 *
 * returns mapping:
 *
 * - incoming packets total : int
 * - incoming volume total : int
 * - outgoing packets total : int
 * - outgoing volume total : int
 *
 * - incoming packets port X : int
 * - incoming volume port X : int
 * - outgoing packets port X : int
 * - outgoing volume port X : int
 *
 * #ifdef PACKAGE_SOCKETS:
 *
 * - incoming packets sockets : int
 * - incoming volume sockets : int
 * - outgoing packets sockets : int
 * - outgoing volume sockets : int
 *
 */
mapping network_stats();

/**
 * named_livings - return named livings
 *
 * returns all those livings [see efun::livings()] which have
 * set_living_name and enable_command called #ifndef NO_ADD_ACTION
 *
 */
object *named_livings( void );

/**
 * min() - searches for the minimum value inside an array
 *
 * Searches  minimum value for (int|float|string) arrays.  If flag is 0 or
 * omitted the minimum value will be returned, otherwise the  first  index
 * of its occurrence.
 *
 * @template {int|float|string} T
 * @param {T*} arr The array to search
 * @returns {T} The minimum value in the array
 */
mixed min(mixed * arr);

/**
 * min() - with a nonzero flag, returns the first index of the minimum
 * value's occurrence (an int) rather than the value itself, so the return
 * type stays `mixed`.
 */
mixed min(mixed * arr, int flag);

/**
 * memory_summary()
 *
 * returns mapping:
 * ([
 * "prog1" : ([
 * "var1" : mem_usage,
 * ...
 * ]),
 * ...
 * ])
 *
 */
mapping memory_summary();

/**
 * max() - searches for the maximum value inside an array
 *
 * Searches  maximum value for (int|float|string) arrays.  If flag is 0 or
 * omitted the maximum value will be returned, otherwise the  first  index
 * of its occurrence.
 *
 * @template {int|float|string} T
 * @param {T*} arr The array to search
 * @returns {T} The maximum value in the array
 */
mixed max(mixed * arr);

/**
 * max() - with a nonzero flag, returns the first index of the maximum
 * value's occurrence (an int) rather than the value itself, so the return
 * type stays `mixed`.
 */
mixed max(mixed * arr, int flag);

/**
 * is_daylight_savings_time
 *
 * returns 1 if given time in given timezone is within daylight saving region
 * 0 if not
 * -1 on error
 *
 */
int is_daylight_savings_time(string timezone, int timestamp);

/**
 * heart_beats - returns an array of all objects with enabled heartbeat
 *
 * returns an array of all objects with enabled heartbeat
 *
 */
object *heart_beats( void );

/**
 * has_cycle() - test whether a value contains a reference loop
 *
 * Returns 1 if the reference graph of <value> contains a loop (a
 * structure that can reach itself), 0 otherwise.
 *
 * The walk follows array and class items, mapping keys and values, and a
 * function pointer's captured argument list. Objects are leaves. Sharing
 * without a loop is NOT a cycle and returns 0.
 *
 * The traversal is iterative and has no nesting-depth limit.
 *
 */
int has_cycle(mixed value);

/**
 * get_os_env() - read an OS environment variable (allow-listed)
 *
 * Returns the value of the operating-system environment variable <name>,
 * or undefined if the variable is not set.
 *
 * Access is denied unless <name> appears in the runtime config option
 * "allowed os environment variables" (or in "writable os environment
 * variables", which implies readability). Both lists are colon-separated
 * and empty by default.
 *
 */
string get_os_env(string name);

/**
 * get_garbage() - get all clones without environments or inventories which are
not shadowing.
 *
 * returns array of all (up to **MAX_ARRAY_SIZE**) those cloned(!) objects which
 * have neither environment nor inventory and aren't shadowing another object
 * and haven't object->super set
 *
 */
object *get_garbage();

/**
 * functions() - returns a string array of function names or mixed* array of
information for all functions in a passed object.
 *
 * Returns an array of strings containing the function names found in
 * <ob>. The functions returned will include all functions, whether public,
 * protected, or private. The <flag> parameter is by default zero.
 *
 * Flag: 0
 * Returns: a string array containing function names, including all inherited
 * functions.
 * ({ "func1", "func2", "func3", "func4", ... })
 *
 * Flag: 1
 * Returns: A two-dimensional array of mixed arrays containing additional
 * information about each function, including all inherited functions.
 *
 * ({
 * ({
 * "func1",    // function name
 * 2,          // number of parameters in function
 * "int",      // return type of function
 * "object",   // the first parameter
 * "string *", // the second parameter
 * }),
 * ...
 * })
 *
 * Flag: 2
 * Like Flag 0, but excludes inherited functions.
 *
 * Flag: 3
 * Like Flag 1, but excludes inherited functions.
 *
 * @param {object} ob - object to query
 * @param {int} [flag] (optional) defaults to 0
 */
mixed *functions(object ob, void|int flag);

/**
 * function_owner - returns the object defining the given function
 *
 * returns the object defining the given function.
 *
 */
object function_owner(function f);

/**
 * find_cycles() - locate every reference loop in a value
 *
 * Returns one index path per slot that closes a reference loop in
 * <value>. An empty array means the value is acyclic. Breaking exactly
 * the returned slots would make the value loop-free; break_cycles()
 * does that in one call.
 *
 * Path syntax, concatenated from the outermost container inward:
 * [3] array item 3, .2 class field 2, ["name"] mapping value,
 * [key <map>] a mapping KEY, (args) a function pointer's captured
 * argument list.
 *
 * Which slot of a loop is reported depends on traversal order, so treat
 * the paths as diagnostics, not as a stable contract.
 *
 */
string *find_cycles(mixed value);

/**
 * file_length - return the line count of a file
 *
 * returns
 *
 * - line count
 * - -1 in case of error (e.g insufficient privs)
 * - -2 if file is directory
 *
 */
int file_length(string file);

/**
 * fetch_variable - fetch a value stored in an object's global variable
 *
 * This efun returns the value stored in the global variable `variable_name`
 * in ob.
 *
 * `variable_name` is name of the global variable.
 * `ob` defaults to this_object() if not specified.
 *
 * If `ob` is not specified, then `variable_name` can be any global variable
 * in the inheritance hierarchy, regardless of scope.  If `ob` is specified,
 * then `variable_name` must be public scope.
 *
 * This is a potential security hazard and, therefore, you may wish to overload
 * this function to perform security checks.
 *
 * int weight = fetch_variable( "weight", this_player() ) ;
 * printf("%d\n", weight") ;
 *
 * // result: 150
 *
 */
mixed fetch_variable(string variable_name, void|object ob);

/**
 * fetch_class_member() - return the value of a specified, indexed member of
an instantiated class.
 *
 * Given an <instantiated_class>, return the value of the <index>th
 * member. This is particularly useful when you have an anonymous
 * class with no labels for the data members.
 *
 * mixed me = assemble_class( ({ "Foo", 42, "Fooville" }) ) ;
 * int age ;
 * string name, city ;
 *
 * name = fetch_class_member( me, 0 ) ;
 * age = fetch_class_member( me, 1 ) ;
 * city = fetch_class_member( me, 2 ) ;
 *
 */
mixed fetch_class_member( mixed instantiated_class, int index );

/**
 * event() - call event_* in other objects with specified parameters. similar
to call_other, but with no return type.
 *
 * Calls "event_" + event_name in target. "event_" + event_name must be a
 * public function.
 *
 * Target can be a single object or an array of objects.
 *
 * If the target is a single object, the event efun will first call the event
 * function in the object and then it will call the event function all of the
 * objects in the target's all_inventory().
 *
 * If the target is an array of objects, the event efun will call the event
 * function in all of the objects specified. Unlike the single-target version,
 * it will not cascade to each of the object's inventories.
 *
 * The efun will pass as its first argument the calling object followed by
 * all of the specified arguments.
 *
 * // In a room
 *
 * // will call event_heal_up on the room, and then every object in the room
 * event( this_object(), "heal_up", 50, 50 ) ;
 *
 * // will call event_heal_up in the results of users() efun
 * event( users(), "heal_up", 25, 25 ) ;
 *
 * // In a player object
 *
 * // To take advantage of this event, write an event_heal_up in the player
 * // object to receive the call
 * void event_heal_up(object source, int health, int mana)
 * {
 * message("heal", sprintf("You were healed %d health and %d mana by %O.\n", health, mana, source), this_object()) ;
 * }
 *
 */
void event(object | object * target, string event_name, mixed *args...);

/**
 * element_of() - returns random elememt of given array
 *
 * returns random elememt of given array
 *
 * @template T
 * @param {T*} arr The array to pick from
 * @returns {T} A random element of the array
 */
mixed element_of(mixed *arr);

/**
 * disassemble_class() - given an instantiated class, returns a mixed* array
with elements comprised of the values of each member of the class.
 *
 * Given an <instantiated_class>, return a mixed array containing the
 * values of all of the members.
 *
 * class person {
 * string name ;
 * int age ;
 * string city ;
 * }
 *
 * void fun()
 * {
 * mixed *result ;
 * class person me = new(class person);
 *
 * me->name = "Foo" ;
 * me->age = 42 ;
 * me->city = "Fooville" ;
 *
 * result = disassemble_class( me ) ;
 *
 * write( sprintf("%O\n", result ) ) ;
 *
 * // ({ /* sizeof() == 3 *\/
 * //   "Foo",
 * //   42,
 * //   "Fooville"
 * // })
 * }
 *
 */
mixed *disassemble_class( mixed instantiated_class );

/**
 * debug_message() - logs a debug message
 *
 * Prints  the  given message on the <stderr> file desciptor of the driver
 * and appends it to the debug log.
 *
 */
void debug_message(string msg);

/**
 * mixed copy(mixed arg) - return a deep copy of an array, buffer, class, or
mapping
 *
 * arg is either one of:
 *
 * - array
 * - buffer (if compiled into driver)
 * - class
 * - mapping
 *
 * returns deep copy
 *
 * This is particularly useful when you wish to have data that is passed
 * by reference, but do not want to alter the original.
 *
 * @template T
 * @param {T} arg The value to copy
 * @returns {T} A deep copy of the same type as the input
 */
mixed copy(mixed arg);

/**
 * compressedp() - returns if interactive connection uses telopt compress
 *
 * returns if interactive connection uses telopt compress
 * #ifdef PACKAGE_COMPRESS
 *
 */
int compressedp(object ob);

/**
 * classes() - return names of classes used by object
 *
 * Return a string array consisting of names of classes used by <ob>.
 *
 * The <verbose> parameter is optional and by default 0.
 *
 * If <verbose> is non-zero, then  additional  information  will  be
 * returned.
 *
 * string *classes_used = classes( ob ) ;
 * // ({ "class_name", }) ;
 *
 * mixed *classes_used = classes( ob, 1 ) ;
 *
 * // ({
 * //     ({
 * //         "class_name",
 * //         ({
 * //             "member_name",
 * //             "type"
 * //         }),
 * //         ...
 * //     }),
 * //     ...
 * // })
 *
 */
mixed *classes(object ob, void|int verbose);

/**
 * break_cycles() - safely clear every reference loop in a value
 *
 * Clears every reference loop in <value> IN PLACE and returns the number
 * of edges that were broken. Because compound values are passed by
 * reference, the caller's value (and every other holder of it) sees the
 * change.
 *
 * Only the loop-closing back-edges are touched: an array/class item or
 * mapping value that closes a loop is overwritten with 0; a mapping key
 * that closes a loop has its whole key/value node deleted; everything
 * not part of a loop is left untouched. One broken edge un-loops an
 * entire ring, so a ring of N containers counts as 1, not N.
 *
 * Afterwards has_cycle(value) is 0 and the value can be saved,
 * deep-copied, and printed again.
 *
 */
int break_cycles(mixed value);

/**
 * base_name - return the base name without object id (OID)
 *
 * In the first version, return the segment of the <text> up to, but
 * not including the first occurrence of #.
 *
 * Like the first version, but performs file_name on <ob> first.
 *
 * Like the second version, but the object is this_object().
 *
 * string path = base_name( "/std/object#123" ) ;  // "/std/object"
 *
 * object ob = new("/std/object) ;
 * string path = base_name( ob ) ;                 // "/std/object"
 *
 * // in /std/object
 * string path = base_name() ;                     // "/std/object"
 *
 */
string base_name(string text);
string base_name(object ob);
string base_name();

/**
 * assemble_class() - provided an array, return a class composed of the members
of that array.
 *
 * Takes an array of <elements> and returns an instantiated class.
 *
 * mixed *elements = ({ "Foo", 42, "Fooville" }) ;
 * mixed cl = assemble_class( elements ) ;
 *
 * write( sprintf( "%O\n", cl ) ) ;
 *
 * // CLASS( 3 elements
 * //   "Foo",
 * //   42,
 * //   "Fooville"
 * //  )
 *
 */
mixed assemble_class( mixed *elements );

/**
 * abs() - return the absolute value of a number
 *
 * Returns the absolute value of the supplied <number>. The result has the
 * same numeric type as its argument: an int for an int, a float for a float.
 *
 * int value = abs( 10 );      // 10
 * int value = abs( -10 );     // 10
 * float value = abs( 3.14 );  // 3.140000
 * float value = abs( -3.14 ); // 3.140000
 *
 */
int abs( int number );

/**
 * abs() - return the absolute value of a float.
 */
float abs( float number );

/**
 * add_a() - prefix a string with the correct indefinite article
 *
 * Returns `str` with "a " or "an " prepended, choosing the article
 * from the following word's sound rather than just its first letter:
 * vowels take "an", but the special cases "us..." ("a user", "a use"),
 * "hour..." ("an hour"), and words already beginning "a "/"an " are
 * handled. A string of only spaces yields "a ".
 *
 */
string add_a( string str );

/**
 * vowel() - test whether a character is a vowel
 *
 * Returns 1 if the character code `c` is an ASCII vowel
 * (a, e, i, o, u in either case), 0 otherwise. Used together with
 * add_a() for article selection.
 *
 */
int vowel( int c );

/**
 * replace() - replace occurrences of a substring, or of many substrings
 *
 * Two forms:
 *
 * - `replace(str, from, to)` returns `str` with every occurrence of the
 *   string `from` replaced by `to` (this is the plain string form,
 *   equivalent to the replace_string() efun).
 * - `replace(str, arr)` takes an even-length array `arr` of
 *   `({ from1, to1, from2, to2, ... })` pairs and applies each
 *   replacement in turn.
 *
 * Errors on an odd-length pair array.
 *
 */
string replace( string str, string *|string from, string|void to );

/**
 * replace_dollars() - expand $-markers in a string
 *
 * Scans `str` for `$`-prefixed markers and substitutes them using
 * `pairs`, an even-length array alternating a marker and its
 * replacement text, e.g.
 * `({ "$name", "Bob", "$place", "the docks" })`. Text that matches no
 * marker is copied through unchanged; if nothing matches, the original
 * string is returned.
 *
 */
string replace_dollars( string str, string *pairs );

/**
 * replace_html() - escape a string for HTML
 *
 * Returns `str` with the HTML-significant characters escaped:
 * `&` becomes `&amp;`, `<` becomes `&lt;`, `>` becomes `&gt;`, and
 * `"` becomes `&quot;`. The result is capped at the driver's maximum
 * string length.
 *
 */
string replace_html( string str );

/**
 * replace_mxp() - escape a string for MXP
 *
 * Returns `str` escaped for MXP output: `&`, `<` and `>` become their
 * entity forms (`&amp;`, `&lt;`, `&gt;`) and each newline is turned into
 * a secure-line MXP `<BR>` tag. The result is capped at the driver's
 * maximum string length.
 *
 */
string replace_mxp( string str );

/**
 * replace_objects() - recursively render objects in a value as strings
 *
 * Walks `value` (an object, array, class, or mapping, to any depth) and
 * returns a copy in which every object is replaced by a descriptive
 * string — its object name plus, via the master apply object_name(),
 * a readable label, or "(destructed)" for a destructed object. Arrays,
 * classes and mappings keep their structure; other values pass through
 * unchanged. Chiefly a debugging / dump helper.
 *
 */
mixed replace_objects( mixed value );

/**
 * roulette_wheel() - weighted-random pick of a mapping key
 *
 * Given a mapping whose values are non-negative integer weights,
 * returns one of its keys chosen at random with probability
 * proportional to that key's weight ("roulette-wheel" selection).
 * Errors on an empty mapping or a negative/non-integer weight.
 *
 */
mixed roulette_wheel( mapping weights );

/**
 * query_multiple_short() - combine several objects into one short description
 *
 * Formats an array of items (objects, or their short strings) into a
 * single natural-language list — grouping identical shorts and counting
 * them, e.g. "two swords, a shield and some coins".
 *
 * The optional arguments tune the output: `type` selects which short
 * (a named category) to query from the objects; `no_dollars` suppresses
 * the `$`-markup used for colour/where clauses; `quiet` omits items
 * flagged as quiet; and `dark` produces the description as seen in the
 * dark. This is a Discworld-mudlib inventory helper.
 *
 */
string query_multiple_short( mixed *items, int|string|void type, int|void no_dollars, int|void quiet, int|void dark );

/**
 * reference_allowed() - Discworld playtester reference check
 *
 * Discworld-mudlib helper: returns whether `referrer` (defaulting to
 * this_player(), or looked up by name if a string is given) is allowed
 * to hold a reference to `referee`, consulting the mudlib's playtester
 * and player handlers. Returns 0 when the handlers are absent, so it is
 * only meaningful in a mudlib that provides them.
 *
 */
int reference_allowed( object referee, string|object|void referrer );
