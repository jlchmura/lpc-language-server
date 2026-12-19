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
 * With the callback OMITTED, returns a promise instead: fulfilled on
 * success, or rejected with the negative int the callback would have
 * received on failure. Inside an async function:
 *
 * ```c
 * #include <file.h>
 *
 * await async_write( "/log/access", entry, WRITE_APPEND );
 * ```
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
 * With the callback OMITTED, returns a promise instead: fulfilled with the
 * file's contents, or rejected with the negative int the callback would have
 * received on failure. Inside an async function:
 *
 * ```c
 * string s = await async_read( "/log/access" );
 * ```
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
 * With the callback OMITTED, returns a promise instead, fulfilled with the
 * sorted array of names. Inside an async function:
 *
 * ```c
 * string *files = await async_getdir( "/log/" );
 * ```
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
 * with that row count, or rejected with the error string. Inside an async
 * function:
 *
 * ```c
 * int rows = await async_db_exec(handle, sql_query);
 * mixed *results = db_fetch(handle, 1);
 * ```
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

