// V1

/** Takes in a value and a predicate function and returns confirms that a value is of a certain type. */
// export function guardType<G extends T, T>(predicate: (value: T) => value is G) {
//   return predicate;
// }

// // EXAMPLES
// type NonNegativeNumber = number & { brand: 'nonNegativeNumber'; };
// function foo(bar: NonNegativeNumber) {
//   return bar;
// }

// // Foo won't accept 3 because it's a branded type; a type guard can help here
// const n1 = 3;
// foo(n1);

// if (guardType((n: number): n is NonNegativeNumber => n > 0)(n1)) {
//   foo(n1);
// }

// V2
/** Takes in a value and a predicate function and returns confirms that a value is of a certain type. */
// export function guardType<G extends T, T>(
//   value: T,
//   predicate: (value: T) => value is G
// ) {
//   return predicate(value);
// }

// export function guard<T, G extends T>(predicate: (value: T) => value is G) {
//   return predicate;
// }

// // EXAMPLES
// type NonNegativeNumber = number & { brand: 'nonNegativeNumber'; };
// function foo(bar: NonNegativeNumber) {
//   return bar;
// }

// // Foo won't accept 3 because it's a branded type; a type guard can help here
// const n1 = 3;
// foo(n1);

// // Using guardType
// if (guardType(n1, (n): n is NonNegativeNumber => n > 0)) {
//   foo(n1);
// }

// const isNonNegativeNumber = guard((n: number): n is NonNegativeNumber => n > 0);
// // const isNonNegativeNumber = (n: number): n is NonNegativeNumber => n > 0;
// if (isNonNegativeNumber(n1)) {
//   foo(n1);
// }

// const isString = guardType(
//   'hey',
//   (s: string): s is string => typeof s === 'string'
// );

// // Alternative
// // First create a simple type guard, then use it.
// const isString2 = (n: unknown): n is string => typeof n === 'string';

// V3
// /** Identity function that takes in a type predicate.
//  *
//  * @recommendation
//  * - 1\. Consider writing a named guard function that can be reused instead
//  *
//  * - 2\. You can also create a quick guard function inline and use, so you don't actually need this utility
//  *
//  * - 3\. Finally, the benefit of using this utility is that TypeScript will complain if you don't pass a predicate function to guard, so regular functions that return boolean won't be accepted as type guards at the type level
//  */
// export function guard<T, G extends T>(predicate: (value: T) => value is G) {
//   return predicate;
// }

// // EXAMPLES
// type NonNegativeNumber = number & { brand: 'nonNegativeNumber'; };
// function foo(bar: NonNegativeNumber) {
//   return bar;
// }

// // Foo won't accept 3 because it's a branded type; a type guard can help here
// const n1 = 3;
// foo(n1);

// const isNonNegativeNumber = guard((n: number): n is NonNegativeNumber => n > 0);
// if (isNonNegativeNumber(n1)) {
//   foo(n1);
// }