/** Returns the first element in the set where predicate is true, and undefined otherwise. */
export function findInSet<T>(set: Set<T>, predicateFn: (element: T) => boolean) {
  for (const element of set) {
    if (predicateFn(element)) return element;
  }
  return;
}