import type { Branded } from '../../branded/branded';
import { isString } from '../is-string/is-string';

/** It represents a non-empty string in TypeScript. There is no primitive data type for this type at runtime. */
export type NonEmptyString = Branded<string, 'nonEmptyString'>;

/** Checks if a value is a non-empty string. This can be used as a type guard. */
export function isNonEmptyString(value: unknown): value is NonEmptyString {
  return isString(value) && value.length > 0;
}