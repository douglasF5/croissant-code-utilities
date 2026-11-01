/** Create a function that compares string values using a custom matcher function. */
export function createStringMatcher<S extends string = string>(
  matcher: (input: S) => boolean
) {
  return (input: S) => matcher(input);
}
