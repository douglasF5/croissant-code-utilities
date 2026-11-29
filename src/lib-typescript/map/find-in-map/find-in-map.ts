/** Returns the first entry in the map where predicate is true, and undefined otherwise. */
export function findInMap<K, V>(map: Map<K, V>, predicateFn: (key: K, value: V) => boolean) {
  for (const entry of map) {
    if (predicateFn(...entry)) return entry;
  }
  return;
}