import type { Nullish } from '../nullability/is-nullish/is-nullish';
import { isObject } from '../object/is-object/is-object';

/** It represents all primitive types in JavaScript. */
export type PrimitiveValue = string
  | number
  | bigint
  | boolean
  | Nullish
  | symbol;

/** Checks if a value is a primitive JavaScript value. */
export function isPrimitiveValue(input: unknown): input is PrimitiveValue {
  // exclude functions because even though javascript consider them to be objects, the typeof operator reports `function` and not object
  return !isObject(input) && typeof input !== 'function';
}