/** Iterate over set values and map over the values directly without creating an intermediate array. */
export function mapSetToArray<T, S>(set: Set<T>, mapper: (value: T) => S) {
  const $resultArray: S[] = [];

  for (const value of set) {
    $resultArray.push(mapper(value));
  }

  return $resultArray;
}
