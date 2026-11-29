import { isInteger } from '../is-integer/is-integer';

/** Checks if a number is a natural integer. */
export function isNaturalInteger(input: unknown): input is number {
  return isInteger(input) && input >= 0;
}