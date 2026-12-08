// arrays.h


/**
 * unique_array() - partitions an array of objects into groups
 *
 * Groups objects together for which the 'separator' function returns  the
 * same  value.  'obarr'  should  be  an array of objects, other types are
 * ignored.  The 'separator' function is called only once in  each  object
 * in  'obarr'.   THe  optional  'skip'  parameter enables a pre-filter on
 * 'obarr', skipping elements which match 'skip'.  The second form works a
 * bit differently.  each element of the array is passed to f and the ele‐
 * ments are partitioned based on the return value of f.   In  particular,
 * the array does not need to be composed of objects.
 *
 * @template {object} T
 * @param {T*} obarr The array of objects to partition
 * @param {string} separator The name of the function in each object to partition by
 * @param {T} skip The value to skip
 * @returns {<T*>*} The partitioned array
 */
varargs mixed unique_array(object *obarr, string separator, mixed skip);

/**
 * @template T
 * @callback uniqueArrayCallback
 * @param {T} element The element to group
 * @returns {mixed} The value to group by -- elements returning equal values are
 *                  grouped together. Its type does not affect the result type, so
 *                  unlike mapArrayCallback there is nothing to parameterise here.
 */


/**
 * unique_array() - partitions an array of objects into groups
 *
 * Groups objects together for which the 'separator' function returns  the
 * same  value.  'obarr'  should  be  an array of objects, other types are
 * ignored.  The 'separator' function is called only once in  each  object
 * in  'obarr'.   THe  optional  'skip'  parameter enables a pre-filter on
 * 'obarr', skipping elements which match 'skip'.  The second form works a
 * bit differently.  each element of the array is passed to f and the ele‐
 * ments are partitioned based on the return value of f.   In  particular,
 * the array does not need to be composed of objects.
 *
 * @template T
 * @param {T*} arr The array of objects to partition
 * @param {uniqueArrayCallback<T>} f The function to use to partition the array
 * @param {T|void} skip The value to skip
 * @returns {<T*>*} The partitioned array
 */
varargs <mixed*>* unique_array(mixed *arr, function f, mixed skip );

/**
 * sort_array() - sort an array
 *
 * The  first  form  returns an array with the same elements as 'arr', but
 * quicksorted in ascending order according to the rules  in  'ob->fun()'.
 * 'ob->fun()'  will  be  passed  two  arguments for each call.  It should
 * return -1, 0, or 1, depending on the relationship of the two  arguments
 * (lesser, equal to, greater than).
 *
 * The second form does the same thing but allows a function pointer to be
 * used instead.
 *
 * For the first and second forms, any additional arguments passed after the
 * comparison function are forwarded to it on each call, appearing after the
 * two elements being compared.
 *
 * The third form returns an array with the same elements  as  'arr',  but
 * quicksorted using built-in sort routines.  A 'direction' of 1 or 0 will
 * quicksort in ascending order, while a 'direction' of -1 will  quicksort
 * in  descending  order.   A  limitation of the built-in sort routines is
 * that the array must be homogeneous, composed entirely of a single type,
 * where  that type is string, int, or float.  Arrays of arrays are sorted
 * by sorting based on the first element, making database sorts possible.
 * @template T
 * @param {T*} arr The array to sort
 * @returns {T*} The sorted array
 */
mixed *sort_array( mixed *arr, string fun, object|string ob, mixed extra... );

/**
 * sort_array() - sort an array using a function pointer to compare elements.
 *
 * @template T
 * @param {T*} arr The array to sort
 * @returns {T*} The sorted array
 */
mixed *sort_array( mixed *arr, function f, mixed extra... );

/**
 * sort_array() - sort an array using the built-in sort routines. A 'direction'
 * of 1 or 0 sorts in ascending order, -1 in descending order.
 *
 * @template T
 * @param {T*} arr The array to sort
 * @returns {T*} The sorted array
 */
mixed *sort_array( mixed *arr, int direction );

/**
 * shuffle() - Rearrange the elements in the array in random order
 *
 * Shuffle the array and return.
 * @template T
 * @param {T*} arr The array to shuffle
 * @returns {T*} The shuffled array
 */
mixed *shuffle(mixed *arr);

/**
 * pointerp() - identifies whether a given variable is an array
 * @param {mixed} arg The argument to check 
 * @returns {arg is mixed*} 1 if 'arg' is an array, otherwise returns 0.
 * @example
 * int is_array = pointerp( ({ 1, 2, 3, 4 }) ); // 1
 * int is_array = pointerp( "Foo" ); // 0
 *
 */
int pointerp( mixed arg );

/**
 * member_array()  -  returns  index of an occurence of a given item in an
array or string
 *
 * Returns the index of the first occurence of 'item' in array  'arr',  or
 * the  first  occurence  at  or after 'start'.  If the item is not found,
 * then -1 is returned.
 * 
 * Note, if the second argument is a string, the first parameter must be an int
 * representing the character you are looking for in the provided string.
 * The string form is a BYTE search: 'start' and the result are byte
 * offsets, and only a single byte (0..255) can match. When that byte
 * answer is not the character answer -- an ASCII 'item' found after
 * non-ASCII text or a CR LF (one character), or found as the start of a
 * longer character (a combining sequence, the LF of a CR LF), or an
 * 'item' above 0x7F searched in text that has non-ASCII bytes -- the
 * driver logs a warning, once per call site. An ASCII 'item' that is not
 * found, or is found before any non-ASCII text, is correct as it is. To
 * find any Unicode code point by character index, use strsrch(str, ch)
 * instead.
 *
 * The optional 'flags' argument is a bit field:
 *
 * 1  - 'item' is a string prefix: elements that start with 'item' match.
 * 2  - search backwards from the end of the array (arrays only); the
 * index of the last match is returned.
 * 4  - 'item' is a function: it is called with each element and the
 * first element for which it returns a truthy value matches.
 * @example
 * ```c
 * member_array( "red", ({ "red", "blue", "red", "green", "red", }) ) ;
 * // 0
 * 
 * member_array( "red", ({ "red", "blue", "red", "green", "red", }) , 1) ;
 * // 2
 * 
 * member_array( "blue", ({ "red", "blue", "red", "green", "red", }) , 3) ;
 * // -1
 * 
 * member_array( "purple", ({ "red", "blue", "red", "green", "red", }) ) ;
 * // -1
 * 
 * member_array('F', "Drink the FluffOS Kool-Aid!") ;
 * // 10
 * 
 * member_array('Z', "Drink the FluffOS Kool-Aid!") ;
 * // -1
 *
 * member_array( (: $1 > 10 :), ({ 1, 5, 42, 77 }), 0, 4 ) ;
 * // 2
 *
 * member_array( "red", ({ "red", "blue", "red" }), 0, 2 ) ;
 * // 2 (last occurrence)
 * ```
 */
varargs int member_array( mixed item, mixed * | string arr, void | int start, void | int flags );

/**
 * map_array() - modify an array of elements via application of a function
 *
 * Returns  an  array  holding  the  items  of 'arr' mapped through either
 * 'ob->fun()' or 'f'.  The function is called for each element  in  'arr'
 * with that element as a parameter. A second parameter 'extra' is sent in
 * each call if given.  Principal function:
 * ```c
 * foreach (index) arr[index] = ob->fun(arr[index],extra);
 * ```
 * The value returned by 'ob->fun(arr[.index.], extra)' replaces the existing
 * element in the array. If 'arr' is not an array, then 0 will be returned.
 *
 */
mixed *map_array( mixed *arr, string fun, object|string ob, mixed extra... );

/**
 * @template T, Y
 * @callback mapArrayCallback
 * @param {T} element The element being mapped
 * @returns {Y} The replacement for that element
 */

/**
 * map_array() - modify an array of elements via application of a function pointer.
 *
 * The result holds whatever 'f' returns, so mapping a `string*` through a callback
 * returning an int yields an `int*`. The `ob->fun()` form above cannot be typed this
 * way -- the function is named by a string, so its return type is not knowable -- and
 * stays `mixed*`.
 *
 * @template T, Y
 * @param {T*} arr The array to map
 * @param {mapArrayCallback<T,Y>} f The function applied to each element
 * @returns {Y*} The mapped array
 */
mixed *map_array( mixed *arr, function f, mixed extra... );

/**
 * filter_array() - return a selective sub-array
 *
 * filter_array() returns an array holding the items of <arr> which passed
 * sucessfully through the function <fun> found in object <ob>.  The func‐
 * tion  <fun>  is  called  for each element in <arr> with that element as
 * parameter.  The second parameter <extra> and following  parameters  are
 * sent  in  each  call  if given.  An object is considered to have passed
 * sucessfully through <fun> (and hence is included in the  return  array)
 * if  <fun>  returns  1.  If f is passed it is used instead of ob->fun().
 * If <arr> is not an array, then 0 will be returned.
 *
 */
mixed *filter_array( mixed *arr, string fun, object|string ob, mixed extra... );

/**
 * filter_array() - return a selective sub-array using a function pointer.
 *
 * Unlike map_array(), filtering selects elements rather than transforming them, so the
 * result holds the same element type as the input -- the callback's return value is only
 * the keep-or-discard test. The `ob->fun()` form above cannot be typed this way and stays
 * `mixed*`.
 *
 * @template T
 * @param {T*} arr The array to filter
 * @param {filterCallback<T>} f Nonzero to keep the element, zero to discard it
 * @returns {T*} The elements that passed the test
 */
mixed *filter_array( mixed *arr, function f, mixed extra... );

/**
 * element_of() - Return an element randomly from the array
 *
 * Returns a random element from an array.
 *
 * @template T
 * @param {T*} arr The array to pick from
 * @returns {T} A random element of the array
 */
mixed element_of(mixed *arr);

/**
 * arrayp() - identifies whether a given variable is an array
 *
 * Returns 1 if 'arg' is an array, otherwise returns 0.
 * 
 * @param {mixed} arg The argument to check
 * @returns {arg is mixed*} 1 if 'arg' is an array, otherwise returns 0.
 * @example
 * int is_array = arrayp( ({ 1, 2, 3, 4 }) ); // 1
 * int is_array = arrayp( "Foo" ); // 0  
 */
int arrayp( mixed arg );

/**
 * allocate() - allocate an array
 *
 * Allocate an array of <size> elements. The number of elements must be
 * >= 0 and not bigger than a system maximum (usually ~10000). All elements
 * are initialized to 0 by default.
 * 
 * If the optional second argument is provided, the values are initialized
 * to that argument, unless the second argument is a functional. In that case,
 * the functional will be evaluated for each array element, with the first
 * argument passed to the functional being the number of the array element.
 *
 */
varargs mixed *allocate( int size, void | mixed value );

