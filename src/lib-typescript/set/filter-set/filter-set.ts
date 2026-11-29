/** Extract elements from a set into a new set based on a predicate function. */
export function toFilteredSet<T>(set: Set<T>, predicateFn: (element: T) => boolean) {
  const $set = new Set<T>();
  for (const element of set) {
    if (predicateFn(element)) {
      $set.add(element);
    };
  }
  return $set;
}

/** Delete elements from the set where predicate is true. */
export function filterSet$<T>($set: Set<T>, predicateFn: (element: T) => boolean) {
  for (const element of $set) {
    if (!predicateFn(element)) {
      $set.delete(element);
    };
  }
}