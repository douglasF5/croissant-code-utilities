/** It applies a mapper function on all entries of a map and returns a new map. */
export function toUpdatedMap<KI, VI, VO>(
  map: Map<KI, VI>,
  mapper: (key: KI, value: VI) => VO
) {
  const $newMap = new Map<KI, VO>();
  for (const entry of map) {
    $newMap.set(entry[0], mapper(entry[0], entry[1]));
  }
  return $newMap;
}
