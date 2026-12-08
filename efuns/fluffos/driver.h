/* These are not automatically provided by the driver */
#define T_INT              "int"
#define T_STRING           "string"
#define T_ARRAY            "array"
#define T_OBJECT           "object"
#define T_MAPPING          "mapping"
#define T_FUNCTION         "function"
#define T_FLOAT            "float"
#define T_BUFFER           "buffer"
#define T_CLASS            "class"
#define T_INVALID          "*invalid*"
#define T_LVALUE           "*lvalue*"
#define T_LVALUE_BYTE      "*lvalue_byte*"
#define T_LVALUE_RANGE     "*lvalue_range*"
#define T_LVALUE_CODEPOINT "*lvalue_codepoint*"
#define T_ERROR_HANDLER    "*error_handler*"
#define T_FREED            "*freed*"
#define T_UNKNOWN          "*unknown*"

// https://github.com/fluffos/fluffos/blob/master/src/include/function.h
#define FP_LOCAL          2
#define FP_EFUN           3
#define FP_SIMUL          4
#define FP_FUNCTIONAL     5
#define FP_G_VAR          6
#define FP_L_VAR          7
#define FP_ANONYMOUS      8
#define FP_MASK           0x0f
#define FP_HAS_ARGUMENTS  0x10
#define FP_OWNER_DESTED   0x20
#define FP_NOT_BINDABLE   0x40

// src/include/localtime.h
/*
 * Definitions for localtime() efun
 */
#define LT_SEC 0
#define LT_MIN 1
#define LT_HOUR 2
#define LT_MDAY 3
#define LT_MON 4
#define LT_YEAR 5
#define LT_WDAY 6
#define LT_YDAY 7
#define LT_GMTOFF 8
#define LT_ZONE 9
#define LT_ISDST 10

/* codes returned by the origin() efun */

#define ORIGIN_BACKEND "driver" /* backwards compat */
#define ORIGIN_DRIVER "driver"
#define ORIGIN_LOCAL "local"
#define ORIGIN_CALL_OTHER "call_other"
#define ORIGIN_SIMUL_EFUN "simul"
#define ORIGIN_INTERNAL "internal"
#define ORIGIN_EFUN "efun"
/* pseudo frames for call_other function pointers and efun pointer */
#define ORIGIN_FUNCTION_POINTER "function_pointer"
/* anonymous functions */
#define ORIGIN_FUNCTIONAL "functional"

#define ERR_IS_NOT 1
#define ERR_NOT_LIVING 2
#define ERR_NOT_ACCESSIBLE 3
#define ERR_AMBIG 4
#define ERR_ORDINAL 5
#define ERR_ALLOCATED 6
#define ERR_THERE_IS_NO 7
#define ERR_BAD_MULTIPLE 8
#define ERR_MANY_PATHS 9

#define EESUCCESS 1       /* Call was successful */
#define EESOCKET -1       /* Problem creating socket */
#define EESETSOCKOPT -2   /* Problem with setsockopt */
#define EENONBLOCK -3     /* Problem setting non-blocking mode */
#define EENOSOCKS -4      /* UNUSED */
#define EEFDRANGE -5      /* Descriptor out of range */
#define EEBADF -6         /* Descriptor is invalid */
#define EESECURITY -7     /* Security violation attempted */
#define EEISBOUND -8      /* Socket is already bound */
#define EEADDRINUSE -9    /* Address already in use */
#define EEBIND -10        /* Problem with bind */
#define EEGETSOCKNAME -11 /* Problem with getsockname */
#define EEMODENOTSUPP -12 /* Socket mode not supported */
#define EENOADDR -13      /* Socket not bound to an address */
#define EEISCONN -14      /* Socket is already connected */
#define EELISTEN -15      /* Problem with listen */
#define EENOTLISTN -16    /* Socket not listening */
#define EEWOULDBLOCK -17  /* Operation would block */
#define EEINTR -18        /* Interrupted system call */
#define EEACCEPT -19      /* Problem with accept */
#define EEISLISTEN -20    /* Socket is listening */
#define EEBADADDR -21     /* Problem with address format */
#define EEALREADY -22     /* Operation already in progress */
#define EECONNREFUSED -23 /* Connection refused */
#define EECONNECT -24     /* Problem with connect */
#define EENOTCONN -25     /* Socket not connected */
#define EETYPENOTSUPP -26 /* Object type not supported */
#define EESENDTO -27      /* Problem with sendto */
#define EESEND -28        /* Problem with send */
#define EECALLBACK -29    /* Wait for callback */
#define EESOCKRLSD -30    /* Socket already released */
#define EESOCKNOTRLSD -31 /* Socket not released */
#define EEBADDATA -32     /* sending data with too many nested levels */

#define ERROR_STRINGS 33 /* sizeof (error_strings) */

// src/include/promise.h
/*
 * The LPC-visible promise surface: promise_status() codes, promise_info()
 * kinds, and the rejection reasons the driver itself produces.
 *
 * Every reason is a constant string with a leading "*", the driver's
 * marker for a value it authored. None of them is an error(): they are
 * delivered outcomes that arrive at an await or acatch like any other
 * rejection, and none reaches the master's error_handler(). No trailing
 * newline -- these are values handed to a rejection handler, not messages
 * printed by error().
 *
 * They are matched by CONTENT, so a mudlib can forge one with throw().
 * That is accepted: the authoritative test is promise_status(), since
 * PROMISE_CANCELLED is a real settlement rather than a reserved string.
 */
#define PROMISE_PENDING   0
#define PROMISE_FULFILLED 1
#define PROMISE_REJECTED  2
#define PROMISE_CANCELLED 3

/* "kind" in a promise_info() entry: what created the promise. */
#define PROMISE_KIND_CREATE     "create"     /* promise_create() */
#define PROMISE_KIND_THEN       "then"       /* promise_then(), promise_catch() */
#define PROMISE_KIND_ASYNC      "async"      /* an async function's result */
#define PROMISE_KIND_COMBINATOR "combinator" /* promise_all() and its siblings */
#define PROMISE_KIND_CALL_OUT   "call_out"   /* call_out(delay), call_out_walltime(delay) */
#define PROMISE_KIND_YIELD      "yield"      /* async_yield() */
#define PROMISE_KIND_IO         "io"         /* async_read() and its siblings */
#define PROMISE_KIND_EXTERNAL   "external"   /* external_run(), external_start() */

/* What a cancelled body's next await raises, and what its promise settles
   with as PROMISE_CANCELLED if nothing catches it. */
#define PROMISE_REASON_CANCELLED "*async function cancelled"

/* The suspended body's owner went away underneath it, so the body can
   never continue. */
#define PROMISE_REASON_DESTRUCTED "*async function owner was destructed while suspended"
#define PROMISE_REASON_RECOMPILED "*async function owner was recompiled while suspended"
#define PROMISE_REASON_REPLACED_PROGRAM "*async function owner's program was replaced while suspended"

/* No stack left to rebuild the frame on when the body was resumed. */
#define PROMISE_REASON_STACK_OVERFLOW "*stack overflow while resuming async function"

/* A promise lost its last reference before it settled, so whoever was
   waiting can never be told. Which one you see says who was waiting: the
   adoption source of a resolve-with-promise, a parked body, or a
   combinator input. */
#define PROMISE_REASON_ADOPTION_COLLECTED "*promise adoption source was collected before settling"
#define PROMISE_REASON_AWAITED_COLLECTED "*awaited promise was collected before settling"
#define PROMISE_REASON_COLLECTED "*promise was collected before settling"

/* A promise cannot adopt itself. */
#define PROMISE_REASON_SELF_RESOLVED "*promise resolved with itself"

/* promise_any() over an empty array: nothing can ever fulfil it. */
#define PROMISE_REASON_ANY_EMPTY "*promise_any: no promises to wait for"

/* An async_yield() still queued when the driver shut down. */
#define PROMISE_REASON_YIELD_SHUTDOWN "*async_yield never ran: the driver shut down"

/* promise_reject(p) with no reason. Substituted so a bare reject is never
   falsy -- acatch signals failure by yielding the reason, so a falsy
   reason would read as success. */
#define PROMISE_REASON_NO_REASON "*promise rejected"

// src/include/hooks.h
/* Mudlib-facing constants for the hook_* efuns. */

/* Exactly one kind bit must be set in the flags argument to hook_attach().
 * For event points (object:create / object:destruct) kind 0 means "the
 * point's kind". */
#define HOOK_BEFORE 0
#define HOOK_DECIDE 0x01
#define HOOK_AFTER 0x02
#define HOOK_AROUND 0x04

#define HOOK_FAIL_CLOSED 0x10 /* with HOOK_DECIDE: a skip/error is a refuse */
/* Reserved -- hook_attach() rejects these until the driver implements them. */
#define HOOK_DEFERRED 0x20
#define HOOK_OVERRIDE_NOMASK 0x40

// src/include/pcre_flags.h
/* PCRE efun flags (kept in high bits to avoid legacy flag collisions).
 *
 * Integer bits are the compatibility surface. Every pcre_* efun also accepts
 * a mapping of named PCRE2 options in the same argument slot -- that is how
 * options that do not fit in a 32-bit LPC int (and substitute / match-limit
 * controls) are exposed. See pcre_config(). */
#define PCRE_DEFAULT 0

/* Compile-time options (same bits as the PCRE1-era flags) */
#define PCRE_I (1 << 16)  /* PCRE2_CASELESS */
#define PCRE_M (1 << 17)  /* PCRE2_MULTILINE */
#define PCRE_S (1 << 18)  /* PCRE2_DOTALL */
#define PCRE_U (1 << 19)  /* PCRE2_UNGREEDY */
#define PCRE_X (1 << 20)  /* PCRE2_EXTENDED */

/* Match-time */
#define PCRE_A (1 << 21)  /* PCRE2_ANCHORED */

/* PCRE2 is the library. Every compile already uses UTF-8, Unicode character
 * properties (UCP: \w \d \s \b and \p{...}), and JIT when the library was
 * built with it. PCRE_NO_UCP restores ASCII-only \w \d \s \b. */
#define PCRE_NO_UCP (1 << 22)           /* clear PCRE2_UCP */
#define PCRE_ENDANCHOR (1 << 23)        /* PCRE2_ENDANCHORED */
#define PCRE_NO_AUTO_CAPTURE (1 << 24)  /* PCRE2_NO_AUTO_CAPTURE */
#define PCRE_FIRSTLINE (1 << 25)        /* PCRE2_FIRSTLINE */
#define PCRE_DUPNAMES (1 << 26)         /* PCRE2_DUPNAMES */
#define PCRE_NOTEMPTY (1 << 27)         /* PCRE2_NOTEMPTY */
#define PCRE_NOTBOL (1 << 28)           /* PCRE2_NOTBOL */
#define PCRE_NOTEOL (1 << 29)           /* PCRE2_NOTEOL */
#define PCRE_PARTIAL (1 << 30)          /* PCRE2_PARTIAL_SOFT */
