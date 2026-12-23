// internals.h

/**
 * traceprefix() - sets the prefix determining which objects to trace
 *
 * If  the  the traceprefix is set (i.e. not 0) tracing will only occur in
 * objects having a name with the set prefix.
 *
 */
string traceprefix( string prefix );

/**
 * trace() - sets trace flags and returns the old ones.
 *
 * Sets  the trace flags and returns the old trace flags.  When tracing is
 * on a lot of information is printed during execution.
 * 
 * The trace bits are:
 * 
 * 1   Trace all function calls to lfuns.
 * 
 * 2   Trace all calls to "call_other".
 * 
 * 4   Trace all function returns.
 * 
 * 8   Print arguments at function calls and return values.
 * 
 * 16  Print all executed stack machine instructions (produces  a  lot  of
 * output!).
 * 
 * 32  Enable trace in heart beat functions.
 * 
 * 64  Trace calls to apply.
 * 
 * 128 Show object name in tracing.
 *
 */
int trace( int traceflags );

/**
 * time_expression()  -  return the amount of real time that an expression
took
 *
 * Evaluate <expr>.  The amount of real time that passed during the evalu‐
 * ation  of  <expr>,  in microseconds, is returned.  The precision of the
 * value is not necessarily 1 microsecond; in fact, it  probably  is  much
 * less precise.
 *
 */
int time_expression( mixed expr );

/**
 * set_malloc_mask()  -  sets the mask controlling display of malloc debug
info
 *
 * This efun is only available when DEBUGMALLOC and DEBUGMALLOC_EXTENSIONS
 * are  both defined in options.h at driver build time.  The mask controls
 * what memory-related debugging information is displayed  as  the  driver
 * allocates  and  deallocates memory.  Read md.c in the driver source for
 * more information.
 *
 */
void set_malloc_mask( int mask );

/**
 * set_debug_level()  -  sets the debug level used by the driver's debug()
macro
 *
 * The purpose of this efun is to allow the amount and type of
 * debugging information produced to be controlled from within the mud
 * (while the driver is running).
 * 
 * The information is printed to stdout as well as to the file specified in
 * the runtime configuration file as the "debug log file" setting.
 * 
 * The level is a bitmask integer or a string. If using an integer, multiple
 * levels can be set by using the bitwise OR operator (|).
 * 
 * The following levels are available:
 * "call_out"        1 << 0
 * "d_flag"          1 << 2
 * "connections"     1 << 3
 * "mapping"         1 << 4
 * "sockets"         1 << 5
 * "comp_func_tab"   1 << 6
 * "LPC"             1 << 7
 * "LPC_line"        1 << 8
 * "event"           1 << 9
 * "dns"             1 << 10
 * "file"            1 << 11
 * "add_action"      1 << 12
 * "telnet"          1 << 13
 * "websocket"       1 << 14
 * 
 * When level is an integer, the debug level will be set to that value,
 * erasing any previous settings.
 * 
 * If level is a string, the debug level for that option will be toggled on,
 * while all other options will be preserved.
 *
 */
void set_debug_level( int | string level );

/**
 * set_config() - set various driver config settings during runtime
 *
 * This efun is used to set the driver's various config settings during
 * runtime. Please refer to the "runtime_config.h" include file for a list of
 * currently recognized options.
 * 
 * Note that this only modifies the currently running options and will not
 * persist across driver restarts.
 *
 * // set the driver's heartbeat to 1000 milliseconds
 * set_config(__RC_HEARTBEAT_INTERVAL_MSEC__, 1000)
 * 
 * // adjust the driver's limit for call_out(0)
 * set_config(__RC_CALL_OUT_ZERO_NEST_LEVEL__, 250)
 *
 */
void set_config( int option, mixed value );

/**
 * rusage() - reports information gathered by the getrusage() system call
 *
 * This  efun  collects  information  gathered  via the getrusage() system
 * call.  Read the getrusage() man  page  for  more  information  on  what
 * information   will   be  collected.   Some  systems  do  not  have  the
 * getrusage() system call but do have the times() system call.  On  those
 * systems,  only  "utime"  and  "stime"  will  be  available.   Times are
 * reported in milliseconds.
 * 
 * Here is an example usage of rusage():
 * 
 * void
 * create()
 * {
 * mapping info;
 * 
 * info = rusage();
 * write("user time = " + info["utime"] + "ms\n");
 * write("system time = " + info["stime"] + "ms\n");
 * }
 * 
 * The available fields are:
 * 
 * utime, stime, maxrss, ixrss, idrss, isrss, minflt,  majflt,  nswap,
 * inblock, oublock, msgsnd, msgrcv, nsignals, nvcsw, nivcsw.
 *
 */
mapping rusage( void );

/**
 * refs - return the number of references to a data structure
 *
 * The number of references to 'data' will be returned by refs().  This is
 * useful for deciding whether or not to make a copy of a  data  structure
 * before returning it.
 *
 */
int refs( mixed data );

/**
 * query_load_average() - forces an error to occur in an object.
 *
 * This  function  returns a string which reports two things: 1) user com‐
 * mands per second, and 2) compiled lines per second.
 *
 */
string query_load_average( void );

/**
 * mud_status() - report various driver and mudlib statistics
 *
 * This  function  writes  driver  and  mudlib  statistics to the caller's
 * screen.  If extra is non-zero,  then  additional  information  will  be
 * written.   This  function  replaces  the hardcoded 'status' and 'status
 * tables' commands in vanilla 3.1.2.
 *
 */
string mud_status( void|int extra );

/**
 * moncontrol() - turns on/off profiling during execution
 *
 * If passed 1, moncontrol() enables profiling.  If passed 0, moncontrol()
 * disables profiling.  It can be called many times during execution, typ‐
 * ical use is to profile only certain parts of driver execution.  moncon‐
 * trol() has no effect if profiling is  not  enabled  at  driver  compile
 * time.
 *
 */
void moncontrol( int on );

/**
 * memory_info - obtain info on object/overall memory usage
 *
 * If  optional argument 'ob' is given, memory_info() returns the approxi‐
 * mate amount of memory that 'ob' is using.  If  no  argument  is  given,
 * memory_info()  returns the approximate amount of memory that the entire
 * mud is using.  Note that the amount of memory the mud is using does not
 * necessarily  correspond  to  the amount of memory actually allocated by
 * the mud from the system.
 *
 */
varargs int memory_info( object ob );

/**
 * malloc_status() - report various statistics related to memory usage.
 *
 * This  function  writes  memory usage statistics to the caller's screen.
 * This function replaces the hardcoded 'malloc' command in vanilla 3.1.2.
 * Note  that  the  output  produced by malloc_status() depends upon which
 * memory management package is chosen  in  options.h  when  building  the
 * driver.
 *
 */
string malloc_status( void );

/**
 * get_config() - query various driver config settings
 *
 * This efun is used to query the driver's various config settings.
 * Please refer to the "runtime_config.h" include file for a list of currently
 * recognized options.
 *
 * get_config( __RC_HEARTBEAT_INTERVAL_MSEC__ );
 * get_config( __RC_CALL_OUT_ZERO_NEST_LEVEL__ );
 *
 * DRIVER NOTE (not in the FluffOS docs): the option's number decides the type.
 * Options 0 to 255 are strings and 256 to 511 are ints (RC_BASE_CONFIG_STR and
 * RC_BASE_CONFIG_INT in "runtime_config.h"), so a call with a known option is
 * typed as one or the other.
 *
 */
string get_config( 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150 | 151 | 152 | 153 | 154 | 155 | 156 | 157 | 158 | 159 | 160 | 161 | 162 | 163 | 164 | 165 | 166 | 167 | 168 | 169 | 170 | 171 | 172 | 173 | 174 | 175 | 176 | 177 | 178 | 179 | 180 | 181 | 182 | 183 | 184 | 185 | 186 | 187 | 188 | 189 | 190 | 191 | 192 | 193 | 194 | 195 | 196 | 197 | 198 | 199 | 200 | 201 | 202 | 203 | 204 | 205 | 206 | 207 | 208 | 209 | 210 | 211 | 212 | 213 | 214 | 215 | 216 | 217 | 218 | 219 | 220 | 221 | 222 | 223 | 224 | 225 | 226 | 227 | 228 | 229 | 230 | 231 | 232 | 233 | 234 | 235 | 236 | 237 | 238 | 239 | 240 | 241 | 242 | 243 | 244 | 245 | 246 | 247 | 248 | 249 | 250 | 251 | 252 | 253 | 254 | 255 which );
int get_config( 256 | 257 | 258 | 259 | 260 | 261 | 262 | 263 | 264 | 265 | 266 | 267 | 268 | 269 | 270 | 271 | 272 | 273 | 274 | 275 | 276 | 277 | 278 | 279 | 280 | 281 | 282 | 283 | 284 | 285 | 286 | 287 | 288 | 289 | 290 | 291 | 292 | 293 | 294 | 295 | 296 | 297 | 298 | 299 | 300 | 301 | 302 | 303 | 304 | 305 | 306 | 307 | 308 | 309 | 310 | 311 | 312 | 313 | 314 | 315 | 316 | 317 | 318 | 319 | 320 | 321 | 322 | 323 | 324 | 325 | 326 | 327 | 328 | 329 | 330 | 331 | 332 | 333 | 334 | 335 | 336 | 337 | 338 | 339 | 340 | 341 | 342 | 343 | 344 | 345 | 346 | 347 | 348 | 349 | 350 | 351 | 352 | 353 | 354 | 355 | 356 | 357 | 358 | 359 | 360 | 361 | 362 | 363 | 364 | 365 | 366 | 367 | 368 | 369 | 370 | 371 | 372 | 373 | 374 | 375 | 376 | 377 | 378 | 379 | 380 | 381 | 382 | 383 | 384 | 385 | 386 | 387 | 388 | 389 | 390 | 391 | 392 | 393 | 394 | 395 | 396 | 397 | 398 | 399 | 400 | 401 | 402 | 403 | 404 | 405 | 406 | 407 | 408 | 409 | 410 | 411 | 412 | 413 | 414 | 415 | 416 | 417 | 418 | 419 | 420 | 421 | 422 | 423 | 424 | 425 | 426 | 427 | 428 | 429 | 430 | 431 | 432 | 433 | 434 | 435 | 436 | 437 | 438 | 439 | 440 | 441 | 442 | 443 | 444 | 445 | 446 | 447 | 448 | 449 | 450 | 451 | 452 | 453 | 454 | 455 | 456 | 457 | 458 | 459 | 460 | 461 | 462 | 463 | 464 | 465 | 466 | 467 | 468 | 469 | 470 | 471 | 472 | 473 | 474 | 475 | 476 | 477 | 478 | 479 | 480 | 481 | 482 | 483 | 484 | 485 | 486 | 487 | 488 | 489 | 490 | 491 | 492 | 493 | 494 | 495 | 496 | 497 | 498 | 499 | 500 | 501 | 502 | 503 | 504 | 505 | 506 | 507 | 508 | 509 | 510 | 511 which );
string | int get_config( int which );

/**
 * find_orphaned_cycles() - detect (and reclaim) memory leaked by dropped
reference loops
 *
 * Scans every live array, class, mapping, and function pointer in the
 * driver and returns the number of blocks that are unreachable -- kept
 * alive only by a reference loop after the last outside reference was
 * dropped.  Pure reference counting can never reclaim such blocks, and no
 * LPC-level tool (refs(), break_cycles()) can reach them anymore.
 *
 * If 'flag' is non-zero, the orphaned blocks are also reclaimed, safely:
 * strings, buffers, and objects they referenced are released normally,
 * values still reachable elsewhere are untouched, and the loop members
 * themselves are freed.
 *
 * Reachable loops are NOT reported -- use has_cycle() / find_cycles() /
 * break_cycles() while you still hold a reference.
 *
 * This efun is only available on debugging builds (DEBUGMALLOC_EXTENSIONS);
 * guard call sites with #if efun_defined(find_orphaned_cycles).
 *
 */
int find_orphaned_cycles(void|int flag);

/**
 * dumpallobj()  - report various statistics on all objects that have been
loaded
 *
 * This function dumps a list of statistics on all objects that have  been
 * loaded.   If  no  argument  is  specified, then the information will be
 * dumped to a file named /OBJ_DUMP.  If an argument  is  specified,  then
 * that name is used as the filename for the dump.
 *
 */
void dumpallobj( string | void );

/**
 * dump_prog() - dump/disassemble an LPC object
 *
 * dump_prog()  dumps  information  about  the program of 'obj' to a file,
 * 'file', or "/PROG_DUMP" if 'file' is not given.  If the current  object
 * does not have write access to the file, it fails.
 * 
 * Flags  can be a combination of the following values: 1 - include a dis‐
 * assembly of the i-code 2 - include line number information
 *
 * @param {object} ob - the object to dump
 * @param {int} flags - the flags to use, defaults to 
 * @param {string} file - the file to dump to, defaults to "/PROG_DUMP"
 */
varargs void dump_prog(object ob, int flags, string file);

/**
 * dump_file_descriptors() - dump the MudOS process file descriptor table
 *
 * This  function  is provided to assist in debugging the MudOS driver and
 * helps overcome deficiencies in some UN*X implementations which  do  not
 * provide  equivalent  or  superior  debugging  facilities as part of the
 * operating system itself.  The interpretation of the output is very sys‐
 * tem-dependent.  Each file descriptor is checked to determine whether it
 * refers to an open file.  If so, information is displayed from the "stat
 * structure" returned by the fstat() system call.
 * 
 * The following output was produced on Lambda Realms running on a Sequent
 * DYNIX/ptx system:
 * 
 * Fd  Device Number  Inode   Mode    Uid    Gid      Size
 * --  -------------  -----  ------  -----  -----  ----------
 * 0     3      2    10319  c  666      0      3           0
 * 1    79      7   164598  f  644   2862      1      789522
 * 2    79      7   164598  f  644   2862      1      789522
 * 3    40    33b     6925  c    0   2862      1           0
 * 4    40    2a4     6943  c    0   2862      1           0
 * 5    79      7   164599  f  600   2862      1       44784
 * 6    40    2e2   145996  c    0   2862      1           0
 * 7    79      7   164601  f  644   2862      1         506
 *
 */
string dump_file_descriptors( void );

/**
 * debugmalloc() - dumps information on malloc'd memory to a file.
 *
 * This efun is only available when DEBUGMALLOC and DEBUGMALLOC_EXTENSIONS
 * are both defined in options.h at driver build time.  The  debugmalloc()
 * efun will dump information on those chunks of memory allocated by DMAL‐
 * LOC() and related macros if the mask bitwise and'd  (&)  with  the  tag
 * supplied  by  the macro (i.e. (mask & tag)) is non-zero.  Read md.c and
 * config.h in the driver source for more information.
 *
 */
string debugmalloc( string filename, void|int mask );

/**
 * debug_levels
 *
 * Returns a mapping of the current debug levels, where the keys are the
 * names of the debug levels and the values 0 (disabled) or the integer
 * value representing the bitmask value of the debug level.
 *
 * set_debug_level( (1 << 0) | (1 << 2) | (1 << 3) | (1 << 4) | (1 << 5) );
 * printf("%O\n", debug_levels());
 * 
 * Result:
 * ([ /* sizeof() == 14 *\/
 * "telnet" : 0,
 * "file" : 0,
 * "LPC_line" : 0,
 * "mapping" : 16,
 * "d_flag" : 4,
 * "add_action" : 0,
 * "event" : 0,
 * "comp_func_tab" : 0,
 * "sockets" : 32,
 * "dns" : 0,
 * "websocket" : 0,
 * "LPC" : 0,
 * "connections" : 8,
 * "call_out" : 1,
 * ])
 *
 */
mapping debug_levels();

/**
 * debug_info() - display debug information
 *
 * debug_info()  is  a general-purpose facility which may be used to debug
 * the MudOS driver.  The debugging information requested is determined by
 * the  first  argument.  Successive arguments are determine by the opera‐
 * tion selected.
 * 
 * The existing operations (0 and 1) require a second  object  type  argu‐
 * ment, and may be used to display the various fields of the MudOS object
 * structure.
 * 
 * The following LPC code was used to generate the sample output:
 * 
 * /* di0.c *\/
 * create() {
 * debug_info(0, this_object());
 * }
 * 
 * O_HEART_BEAT      : FALSE
 * O_IS_WIZARD       : FALSE
 * O_ENABLE_COMMANDS : FALSE
 * O_CLONE           : FALSE
 * O_DESTRUCTED      : FALSE
 * O_SWAPPED         : FALSE
 * O_ONCE_INTERACTIVE: FALSE
 * O_RESET_STATE     : FALSE
 * O_WILL_CLEAN_UP   : FALSE
 * O_WILL_RESET: TRUE
 * total light : 0
 * next_reset  : 720300560
 * time_of_ref : 720299416
 * ref         : 2
 * swap_num    : -1
 * name        : 'u/c/cynosure/di0'
 * next_all    : OBJ(bin/dev/_update)
 * This object is the head of the object list.
 * 
 * /* di1.c *\/
 * create() {
 * debug_info(1, this_object());
 * }
 * 
 * program ref's 1
 * Name u/c/cynosure/di1.c
 * program size 10
 * num func's 1 (16)
 * num strings 0
 * num vars 0 (0)
 * num inherits 0 (0)
 * total size 104
 *
 */
mixed debug_info( int operation... );

/**
 * cache_stats() - report various driver and mudlib statistics
 *
 * This  efun  is only available if CACHE_STATS is defined in options.h at
 * driver build time.  This efun  dumps  statistics  on  the  call_other()
 * cache hit rate to the caller's screen.
 *
 */
string cache_stats( void );

