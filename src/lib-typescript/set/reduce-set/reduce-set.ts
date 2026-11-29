/** Reduce elements in a set. */
export function reduceSet<T, S>(
  set: Set<T>,
  reducer: ($draft: S, currentElement: T) => S,
  initialValue: S
) {
  let $result = initialValue;
  for (const element of set) {
    $result = reducer($result, element);
  }
  return $result;
}
