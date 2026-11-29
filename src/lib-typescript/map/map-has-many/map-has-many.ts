/** It checks if a map contains all keys from a list. */
export function mapHasAll<K, V>(map: Map<K, V>, ...keys: K[]) {
  return keys.every(element => map.has(element));
}

/** It checks if a map contains at least one key from a list. */
export function mapHasSome<K, V>(map: Map<K, V>, ...keys: K[]) {
  return keys.some(element => map.has(element));
}