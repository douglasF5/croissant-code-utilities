import type { TypePredicate } from '../../type-predicate/type-predicate';

/** It represents the most loose shape of a set. */
export type BaseSet = Set<unknown>;

/** Checks whether a value is a set object instantiated directly from the Set class. */
export function isSet(input: unknown): input is BaseSet {
  return input instanceof Set && Object.getPrototypeOf(input) === Set.prototype;
}

/** Checks if a value is a map with specific keys and values. */
export function isSetOf<V>(input: unknown, predicate: TypePredicate<V>): input is Set<V> {
  // - check if input is a valid map object instantiated directly from the Map class
  if (!(isSet(input))) return false;

  // - check if all entries pass the type checks
  for (const entry of input.entries()) {
    if (predicate(entry[0])) continue;
    return false;
  }

  return true;
}