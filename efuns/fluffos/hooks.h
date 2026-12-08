// hooks.h

/**
 * hook_attach() - attach a handler at a driver join point
 *
 * Registers 'action' at the named join 'point'. Returns a positive
 * attachment id on success. Authorization goes through the master apply
 * valid_hook(). See the Hooks concept page for join points, handler
 * signatures, tiers, and eval credit.
 *
 * Wired points: `call_other:miss`, `apply:miss`, `object:create`,
 * `object:destruct`, `function`, `efun:<name>`, `net:accept`,
 * `net:ws_upgrade`, `net:read`, `net:write`, `net:telnet`, `net:tls`,
 * `net:resolve`. `call_other:miss`, `apply:miss`, and `function` require
 * `object` or `target` in 'spec' (live object or a name pattern: exact,
 * `"path/"`, `"path*"`, or `"*"`). The same pattern rules apply to
 * `function` and `efun:<name>` (e.g. `efun:set*`).
 *
 * 'action' is a function pointer, or `"count"` / `"time"` for C-side
 * aggregation. `"time"` requires `function` + `HOOK_AFTER`. 'flags'
 * selects the kind (`HOOK_BEFORE` / `HOOK_DECIDE` / `HOOK_AFTER` /
 * `HOOK_AROUND`; event points accept `0` for the point's kind) plus
 * optional `HOOK_FAIL_CLOSED`. `HOOK_DEFERRED` and `HOOK_OVERRIDE_NOMASK`
 * are reserved and rejected. Constants are in `include/hooks.h`.
 *
 * ```c
 * #include <hooks.h>
 *
 * int id = hook_attach(
 *     "call_other:miss",
 *     (: on_miss :),
 *     ([ "label": "typo-finder", "object": this_object() ]),
 *     HOOK_BEFORE
 * );
 * ```
 *
 * @see hook_detach, hook_query, hook_list, hook_proceed
 */
int hook_attach( string point, mixed action, mapping spec, int flags );

/**
 * hook_detach() - remove a previously attached hook
 *
 * Detaches the attachment identified by 'id' (from hook_attach()). A
 * missing or already-detached id is a no-op. Only the owner or the master
 * may detach. Ownership also ends when the owning object is destructed;
 * the driver re-asks valid_hook() after the master is recompiled and drops
 * attachments that are no longer granted.
 *
 * @see hook_attach, hook_query, hook_list
 */
void hook_detach( int id );

/**
 * hook_query() - inspect a live hook attachment
 *
 * Returns a mapping describing the attachment 'id', or an empty mapping
 * if the id is unknown. Keys include `"id"`, `"point"`, `"owner"`,
 * `"label"`, `"flags"`, `"priority"`, `"expires"`, `"events"`,
 * `"errors"`, `"skipped"`, `"dropped"`, `"eval_us"`, and `"last_fired"`.
 * Count/time attachments may also include `"rows"`.
 *
 * @see hook_attach, hook_list, hook_detach
 */
mapping hook_query( int id );

/**
 * hook_list() - enumerate live hook attachments
 *
 * Returns an array of the same mappings that hook_query() produces. With
 * no argument, every live attachment is listed. With an 'owner', only that
 * object's attachments are returned.
 *
 * @see hook_attach, hook_query, hook_detach
 */
mapping *hook_list( void | object owner );

/**
 * hook_proceed() - run the wrapped call from a HOOK_AROUND handler
 *
 * Valid only inside a `HOOK_AROUND` handler attached to the `function`
 * join point. Runs the real LPC function once and returns its result.
 * Calling it a second time, or outside an around handler, is an error.
 *
 * With no argument, the original call arguments are used. With a
 * `mixed *args` argument, those values are passed to the body instead;
 * missing trailing arguments take their declared defaults, and a varargs
 * function receives its extra arguments as an array, as in any call.
 *
 * If the body raises an error, hook_proceed() raises the same error in
 * the handler, which may catch it. If the handler does not, the error
 * reaches the original caller, and the body is not run a second time.
 *
 * Errors if the target object was destructed or recompiled since the
 * call was made.
 *
 * @see hook_attach, hook_detach
 */
mixed hook_proceed( void | mixed *args );
