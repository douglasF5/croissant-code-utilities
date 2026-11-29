/** Iterate over object entries and check if all values are truthy without creating an intermediate array. */
export function everyObjectEntry<T extends Record<string, unknown>>(
  object: T,
  predicate: (key: keyof T, value: T[keyof T]) => boolean
): boolean {
  let $isAllTrue = true;

  for (const key in object) {
    if (predicate(key, object[key])) continue;
    $isAllTrue = false;
    break;
  }

  return $isAllTrue;
}
