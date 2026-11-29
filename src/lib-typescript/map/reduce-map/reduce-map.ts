/** Reduce entries in a map. */
export function reduceMap<K, V, S>(
  map: Map<K, V>,
  reducer: ($draft: S, currentEntry: [K, V]) => S,
  initialValue: S
) {
  let $result = initialValue;
  for (const entry of map) {
    $result = reducer($result, entry);
  }
  return $result;
}
