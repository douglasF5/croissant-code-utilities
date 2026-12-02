import type { PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';

/** It represents the most loose shape of a map. */
export type SomeMap = Map<unknown, unknown>;

/** Checks whether a value is a map object instantiated directly from the Map class. */
export function isSomeMap(input: unknown): input is SomeMap {
  return input instanceof Map && Object.getPrototypeOf(input) === Map.prototype;
}

/** Checks if a value is a map with specific keys and values. */
export function isMapOf<K, V>(input: unknown, keyPredicate: PredicativeGuard<K>, valuePredicate: PredicativeGuard<V>): input is Map<K, V> {
  // - check if input is a valid map object instantiated directly from the Map class
  if (!(isSomeMap(input))) return false;

  // - check if all entries pass the type checks
  for (const entry of input.entries()) {
    if (keyPredicate(entry[0]) && valuePredicate(entry[1])) continue;
    return false;
  }

  return true;
}
