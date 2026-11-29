/** Helper function that adds an element to a set if it's not already there, otherwise, it deletes the element from the set. */
export function addOrDelete$<T>(set$: Set<T>, input: T) {
  if (set$.has(input)) {
    return set$.delete(input);
  }
  set$.add(input);
  return set$;
}