/** Create a shallow copy of a map so you can mutate the copy instead of the original one. */
export function toUpdatedMap<K, V>(
  map: Map<K, V>,
  mapper: (draft: Map<K, V>) => Map<K, V>
) {
  return mapper(new Map(map));
}
