import type { PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';

/** It represents the most loose shape of an array. */
export type SomeArray = Array<unknown>;

/**
 * Checks whether the input is an array, including subclasses
 * and arrays originating from other realms.
 */
export function isSomeArray(input: unknown): input is SomeArray {
  return Array.isArray(input);
}

/**
 * Checks whether the input is a direct instance of the
 * current realm's native Array class.
 */
export function isArrayInstance(input: unknown): input is SomeArray {
  return input instanceof Array && Object.getPrototypeOf(input) === Array.prototype;
}

/** Checks if a value is an array and its containing elements that conform to a specific type. */
export function isArrayOf<T>(input: unknown, predicate: PredicativeGuard<T>): input is Array<T> {
  return isSomeArray(input) && input.every(predicate);
}
