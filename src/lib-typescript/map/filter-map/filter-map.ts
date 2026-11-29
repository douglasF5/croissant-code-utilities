/** Extract entries from a map into a new map based on a predicate function. */
export function toFilteredMap<K, V>(map: Map<K, V>, predicateFn: (key: K, value: V) => boolean) {
  const $map = new Map<K, V>();
  for (const entry of map) {
    if (predicateFn(...entry)) {
      $map.set(...entry);
    };
  }
  return $map;
}

/** Delete entries from the map where predicate is true. */
export function filterMap$<K, V>($map: Map<K, V>, predicateFn: (key: K, value: V) => boolean) {
  for (const entry of $map) {
    if (!predicateFn(...entry)) {
      $map.delete(entry[0]);
    };
  }
}