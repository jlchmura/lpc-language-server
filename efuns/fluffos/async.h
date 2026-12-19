// async.h

/**
 * async_write() - writes a string to a file then executes a callback
 *
 * Write the string 'str' to the file 'file', creating the file if it does
 * not exist. The write happens in the background; async_write() returns
 * without waiting for it.
 *
 * 'flag' is required, unlike in write_file(), where it defaults to 0. It
 * is a set of bits, defined in `include/file.h`, that can be combined
 * with `|`:
 *
 * - `WRITE_APPEND` (0): append to the file
 * - `WRITE_OVERWRITE` (1): overwrite the file instead of appending
 * - `WRITE_GZIP` (2): write the data gzip-compressed
 *
 * `WRITE_OVERWRITE | WRITE_GZIP` replaces the file with compressed data.
 *
 * 'callback' is a function pointer. It is called with one argument, the
 * result, once the write has finished.
 *
 * The path is checked with valid_write() in the master object, which is
 * passed "write_file" as the calling function. If it is denied,
 * async_write() throws the error "permission denied" immediately; the
 * callback is not called and no promise is returned.
 *
 * Unlike write_file, which returns 0 for failure or 1 for success, this efun
 * will return -1 for failure and 0 for success to the callback.
 * 
 * The callback should follow this format:
 * 
 * function (int res) {
 * // -1 for failure
 * //  0 for success
 * }
 *
 * With the callback OMITTED, returns a promise instead: fulfilled (with
 * undefined) on success, rejected with -1 on failure. `await` raises a
 * rejection as an error, so wrap it in `acatch()` to handle a failed write.
 * `acatch()` returns:
 *
 * - `0`: the data was written
 * - `-1`: the write failed
 * - `"*permission denied\n"`: valid_write() denied the path
 *
 * Inside an async function:
 *
 * ```c
 * #include <file.h>
 *
 * async void save_report( string file, string data ) {
 *     mixed err = acatch( await async_write( file, data, WRITE_OVERWRITE ) );
 *
 *     if( stringp( err ) )    // an error, such as "*permission denied\n"
 *         write( "Could not save the report: " + err );
 *     else if( err )          // -1
 *         write( "Could not save the report: write failed.\n" );
 *     else                    // 0
 *         write( "Report saved.\n" );
 * }
 * ```
 *
 * Without `acatch()`, a failure ends the async function at the `await`, and
 * the function's own promise is rejected with the same value. A plain
 * `catch()` cannot be used: `await` inside one is a compile error.
 *
 */
void async_write( string file, string str, int flag, function callback );
promise async_write( string file, string str, int flag );

/**
 * async_read() - read a file into a string then executes a callback
 *
 * Read  a  line  of text from a file into a string.  Normally, read_file
 * takes a second and third arguments for start_line and number_of_lines to
 * read, but async_read will return the entire file to the callback.
 * 
 * The callback should follow this format:
 * 
 * function(mixed res) {
 * // -1 for file not read
 * // string file contents otherwise
 * }
 *
 * With the callback OMITTED, returns a promise instead: fulfilled with
 * the file's contents, or rejected with -1 on failure. `await` raises a
 * rejection as an error, so wrap it in `acatch()` to handle a failed read.
 * `acatch()` returns:
 *
 * - `0`: the file was read
 * - `-1`: the file could not be read
 * - `"*permission denied\n"`: valid_read() denied the path
 *
 * The contents come from the `await` itself, so assign them inside the
 * `acatch()`:
 *
 * ```c
 * async void show_file( string file ) {
 *     string text;
 *     mixed err = acatch( text = await async_read( file ) );
 *
 *     if( stringp( err ) )    // an error, such as "*permission denied\n"
 *         write( "Could not read the file: " + err );
 *     else if( err )          // -1
 *         write( "Could not read the file: read failed.\n" );
 *     else                    // 0
 *         write( text );
 * }
 * ```
 *
 * Without `acatch()`, a failure ends the async function at the `await`, and
 * the function's own promise is rejected with the same value. A plain
 * `catch()` cannot be used: `await` inside one is a compile error.
 *
 */
void async_read( string file, function callback );
promise async_read( string file );

/**
 * async_getdir() - returns information pertaining to a filesystem directory
 *
 * 'dir' names a directory ("/u/", "/adm" -- the trailing slash is
 * optional). Every filename in that directory is returned to the callback
 * as a sorted array of strings. "." and ".." are never included.
 *
 * Unlike the get_dir routine, 'dir' is not a file specification: '*' and
 * '?' are not wildcards here, and a path naming a plain file or containing
 * a wildcard is not a directory, so it yields an empty array. Filter the
 * returned names in LPC instead. This efun also does not take an integer
 * second argument to specify more information (filename, filesize, last
 * touched).
 *
 * The callback should follow this format:
 *
 * function(mixed res) {
 * // empty array when the directory doesn't exist, can't be
 * //   opened, or holds no files
 * // otherwise a sorted array of filenames
 * }
 *
 * A directory that does not exist is not an error: the callback receives
 * an empty array, and the promise form is fulfilled with one. It is never
 * rejected and never yields 0, so a missing directory and an empty one are
 * indistinguishable here -- use file_size() to tell them apart.
 *
 * With the callback OMITTED, returns a promise fulfilled with the sorted
 * array of names. The promise itself is never rejected, but the call raises
 * an error when valid_read() denies the path, so wrap it in `acatch()` to
 * handle that. `acatch()` returns:
 *
 * - `0`: the array was delivered, possibly empty
 * - `"*permission denied\n"`: valid_read() denied the path
 *
 * The names come from the `await` itself, so assign them inside the
 * `acatch()`:
 *
 * ```c
 * async void list_dir( string dir ) {
 *     string *names;
 *     mixed err = acatch( names = await async_getdir( dir ) );
 *
 *     if( err )                       // "*permission denied\n"
 *         write( "Could not list the directory: " + err );
 *     else if( !sizeof( names ) )     // empty, or no such directory
 *         write( "No files found.\n" );
 *     else
 *         write( implode( names, "\n" ) + "\n" );
 * }
 * ```
 *
 * Without `acatch()`, an error ends the async function at that point, and
 * the function's own promise is rejected with the same value. A plain
 * `catch()` cannot be used: `await` inside one is a compile error.
 *
 */
void async_getdir( string dir, function callback );
promise async_getdir( string dir );

/**
 * async_db_exec() - execute an sql statement, then call back or return a promise
 *
 * This function will execute the passed sql statement for the given
 * database handle.
 *
 * With a callback, the call returns 0 and the callback is invoked later
 * with one argument: the number of matched rows on success, or the error
 * string db_exec() would have returned on failure. Arguments after the
 * callback are passed through to it, after that result.
 *
 * ```c
 * async_db_exec(
 *     handle,
 *     sql_query,
 *     function (int rows) { // number of matched rows
 *         mixed *results = db_fetch(handle, 1);
 *         db_close(handle);
 *     }
 * );
 * ```
 *
 * With the callback OMITTED, the call returns a promise instead: fulfilled
 * with that row count, or rejected with the error string. `await` raises a
 * rejection as an error, so wrap it in `acatch()` to handle a failed
 * statement. `acatch()` returns 0 on success and a string on failure. The
 * row count comes from the `await` itself, so assign it inside the
 * `acatch()`:
 *
 * ```c
 * async void show_players(int handle) {
 *     int rows;
 *     mixed err = acatch(rows = await async_db_exec(handle, "SELECT name FROM players"));
 *
 *     if (err) { // the error string
 *         write("Query failed: " + err + "\n");
 *         return;
 *     }
 *
 *     for (int i = 1; i <= rows; i++)
 *         write(db_fetch(handle, i)[0] + "\n");
 * }
 * ```
 *
 * The database's own error text arrives as is. An error raised by the
 * driver, such as an invalid handle or a denial by `valid_database()`,
 * starts with `*` and ends with a newline, as it does with `catch()`.
 *
 * Without `acatch()`, a failure ends the async function at the `await`, and
 * the function's own promise is rejected with the same value. A plain
 * `catch()` cannot be used: `await` inside one is a compile error.
 *
 * A statement the backend rejects is the same failure in both forms. On
 * success an INSERT, UPDATE or DELETE fulfills with 0, because those
 * statements have no result rows.
 *
 * When the 'this_player in call_out' driver setting is enabled,
 * this_player() inside the callback is preserved from the time the
 * request was made, like call_out().
 *
 * @see db_commit, db_exec, db_fetch, db_rollback
 */
void async_db_exec( int handle, string sql_query, string | function callback, mixed arg ... );
promise async_db_exec( int handle, string sql_query );

