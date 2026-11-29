import { isFiniteNumber } from '../is-finite-number/is-finite-number';
import { isInteger } from '../is-integer/is-integer';

/** Brand for the float number type. */
export type FloatNumberBrand = 'floatNumber';

/** Checks if a value is an float number. */
export function isFloat(input: unknown): input is number {
  if (isFiniteNumber(input) && !isInteger(input)) {
    return Math.trunc(input) === input;
  }
  return false;
}