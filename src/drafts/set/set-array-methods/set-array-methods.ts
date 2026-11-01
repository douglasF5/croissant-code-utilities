// Array-like methods for sets

/** Map over the items in a set. */
export function mapSet<T, S>(set: Set<T>, mapper: (value: T) => S) {
  const $resultSet = new Set<S>();

  for (const value of set) {
    $resultSet.add(mapper(value));
  }

  return $resultSet;
}

/** Filter items in a set. */
// TODO: REVIEW THIS
export function filterSet<T>(
  set: Set<T>,
  filter: (value: T, index: number) => boolean
) {
  return new Set(Array.from(set).filter(filter));
}

/** Reduce items in a set. */
// TODO: REVIEW THIS
export function reduceSet<T, S>(
  set: Set<T>,
  reducer: (partial: S, current: T, index: number) => S,
  initialValue: S
) {
  const transformedArray = Array.from(set).reduce((partial, current, index) => {
    const transformedValue = reducer(partial, current, index);
    return transformedValue;
  }, initialValue);

  return transformedArray;
}
