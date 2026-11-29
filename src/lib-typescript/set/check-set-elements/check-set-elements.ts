/** It checks if all elements in a set pass a predicate function. */
export function everyInSet<T>(set: Set<T>, predicateFn: (element: T) => boolean) {
  let $result = true;
  for (const element of set) {
    if (predicateFn(element)) continue;
    $result = false;
    break;
  }
  return $result;
}

/** It checks if at least one element in a set pass a predicate function. */
export function someInSet<T>(set: Set<T>, predicateFn: (element: T) => boolean) {
  let $result = false;
  for (const element of set) {
    if (!predicateFn(element)) continue;
    $result = true;
    break;
  }
  return $result;
}