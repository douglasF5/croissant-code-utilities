// Union
/** Combines all entries from multiple maps into a target map. The target map is mutated. */
export function mergeMaps$<K, V>($targetMap: Map<K, V>, ...maps: Map<K, V>[]) {
  for (const map of maps) {
    for (const entry of map) {
      $targetMap.set(...entry);
    }
  }
}

/** Combines all entries from multiple maps into a new map. */
export function toMergedMap<K, V>(...maps: Map<K, V>[]) {
  const $targetMap = new Map<K, V>();
  for (const set of maps) {
    for (const entry of set) {
      $targetMap.set(...entry);
    }
  }
  return $targetMap;
}

// Intersection
/** Creates a new map with elements that belong to two given maps at the same time. */
export function mapIntersection<K, V>(mapA: Map<K, V>, mapB: Map<K, V>) {
  const $map = new Map<K, V>();
  for (const entry of mapA) {
    if (mapB.has(entry[0])) $map.set(...entry);
  }
  return $map;
}

// Difference
/** Create a new map with entries that belong in one of the two maps but not in the other. */
export function mapDifference<K, V>(mapA: Map<K, V>, mapB: Map<K, V>) {
  const $map = new Map<K, V>();
  for (const entry of mapA) {
    if (!mapB.has(entry[0])) {
      $map.set(...entry);
    }
  }
  return $map;
}

/** Create a new map with entries that do not belong in either map at the same time. */
export function setSymmetricDifference<K, V>(mapA: Map<K, V>, mapB: Map<K, V>) {
  const $map = new Map<K, V>();
  for (const entry of mapA) {
    if (!mapB.has(entry[0])) {
      $map.set(...entry);
    }
  }
  for (const entry of mapB) {
    if (!mapA.has(entry[0])) {
      $map.set(...entry);
    }
  }
  return $map;
}
