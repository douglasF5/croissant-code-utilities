/** It checks if a set contains all elements from a list. */
export function setHasAll<T>(set: Set<T>, ...input: T[]) {
  return input.every(element => set.has(element));
}

/** It checks if a set contains at least one element from a list. */
export function setHasSome<T>(set: Set<T>, ...input: T[]) {
  return input.some(element => set.has(element));
}