import { isFiniteNumber } from '../is-finite-number/is-finite-number';

/** Brand for the negative number type. */
export type NegativeNumberBrand = 'negativeNumber';

/** Checks if a value is a negative number. */
export function isNegativeNumber(input: unknown): input is number {
  return isFiniteNumber(input) && input < 0;
}