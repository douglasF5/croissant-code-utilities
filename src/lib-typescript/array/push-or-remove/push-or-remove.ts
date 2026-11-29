/** Uses a predicate function to search for a value in the array and removes it in case it's found, otherwise, it pushes it on to the array. */
export function pushOrRemove$<T>($array: T[], predicateFn: (element: T, index: number) => boolean, value: T) {
  const indexToBeRemoved = $array.findIndex(predicateFn);
  if (indexToBeRemoved === -1) {
    $array.push(value);
    return $array;
  }
  return $array.splice(indexToBeRemoved, 1);
}

/** Uses a predicate function to search for values in the array and removes them in case they're found, otherwise, it pushes them on to the array. */
export function pushOrRemoveMany$<T>($array: T[], predicateFn: (element: T, index: number) => boolean, ...values: T[]) {
  values.forEach(value => pushOrRemove$($array, predicateFn, value));
}