/** Create a shallow copy of a set so you can mutate the copy instead of the original one. */
export function toUpdatedSet<T>(
  set: Set<T>,
  mapper: (draft: Set<T>) => Set<T>
) {
  return mapper(new Set(set));
}
