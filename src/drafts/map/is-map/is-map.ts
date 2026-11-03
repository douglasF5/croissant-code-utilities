import type { TypePredicate } from '../../type-predicate/type-predicate';

/** It represents the most loose shape of a map. */
export type BaseMap = Map<unknown, unknown>;

/** Checks whether a value is a map object instantiated directly from the Map class. */
export function isMap(input: unknown): input is BaseMap {
  return input instanceof Map && Object.getPrototypeOf(input) === Map.prototype;
}

/** Checks if a value is a map with specific keys and values. */
export function isMapOf<K, V>(input: unknown, keyPredicate: TypePredicate<K>, valuePredicate: TypePredicate<V>): input is Map<K, V> {
  // - check if input is a valid map object instantiated directly from the Map class
  if (!(isMap(input))) return false;

  // - check if all entries pass the type checks
  for (const entry of input.entries()) {
    if (keyPredicate(entry[0]) && valuePredicate(entry[1])) continue;
    return false;
  }

  return true;
}