/** It applies a mapper function on all elements of a set and returns a new set. */
export function toUpdatedSet<T, S>(set: Set<T>, mapper: (element: T) => S) {
  const $newSet = new Set<S>();
  for (const element of set) {
    $newSet.add(mapper(element));
  }
  return $newSet;
}