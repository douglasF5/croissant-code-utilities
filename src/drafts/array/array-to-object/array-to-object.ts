/** Convert arrays into objects. */
export function arrayToObject<T = unknown>(
  array: readonly T[],
  getKey?: (value: T, index: number, array: readonly T[]) => string
) {
  // Case: empty array
  if (array.length === 0) return {};

  // Case: non empty array
  const keyGetter = getKey ?? ((_: T, index: number) => String(index));

  const object = array.reduce<Record<string, T>>((partial, current, index) => {
    const key = keyGetter(current, index, array);
    partial[key] = current;
    return partial;
  }, {} as Record<string, T>);

  return object;
}