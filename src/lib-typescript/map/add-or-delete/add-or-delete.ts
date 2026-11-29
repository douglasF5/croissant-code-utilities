/** Helper function that adds an element to a map if it's not already there, otherwise, it deletes the element from the map. */
export function addOrDelete$<K, V>(map$: Map<K, V>, key: K, value: V) {
  if (map$.has(key)) {
    return map$.delete(key);
  }
  map$.set(key, value);
  return map$;
}