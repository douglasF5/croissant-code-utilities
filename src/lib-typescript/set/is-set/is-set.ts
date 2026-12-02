import type { PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';

/** It represents the most loose shape of a set. */
export type SomeSet = Set<unknown>;

/** Checks whether a value is a set object. */
export function isSomeSet(input: unknown): input is SomeSet {
  return input instanceof Set;
}

/** Checks whether a value is a set object instantiated directly from the Set class. */
export function isSetInstance(input: unknown): input is SomeSet {
  return input instanceof Set && Object.getPrototypeOf(input) === Set.prototype;
}

/** Checks if a value is a set with specific values. */
export function isSetOf<V>(input: unknown, predicate: PredicativeGuard<V>): input is Set<V> {
  // - check if input is a valid map object instantiated directly from the Map class
  if (!(isSomeSet(input))) return false;
  // - check if all entries pass the type checks
  for (const value of input.values()) {
    if (predicate(value)) continue;
    return false;
  }
  return true;
}
