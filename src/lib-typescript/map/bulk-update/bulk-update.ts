/** Deletes multiple elements from a map. */
export function deleteFromMap$<K, V>($map: Map<K, V>, ...keys: K[]) {
  keys.forEach(element => $map.delete(element));
}