/** Iterate over object entries and check if some values are truthy without creating an intermediate array. */
export function someObjectEntry<T extends Record<string, unknown>>(
  object: T,
  predicate: (key: keyof T, value: T[keyof T]) => boolean
): boolean {
  let $isSomeTrue = false;

  for (const key in object) {
    if (predicate(key, object[key])) {
      $isSomeTrue = true;
      break;
    }
  }

  return $isSomeTrue;
}
