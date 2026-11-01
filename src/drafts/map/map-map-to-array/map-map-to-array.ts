/** Iterate over map entries and map over the values directly without creating an intermediate array. */
export function mapMapToArray<K, V, R>(
  map: Map<K, V>,
  mapper: (key: K, value: V) => R
): R[] {
  const $array: R[] = [];

  map.forEach((value, key) => {
    $array.push(mapper(key, value));
  });

  return $array;
}
