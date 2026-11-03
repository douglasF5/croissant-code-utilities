import { isFiniteNumber } from '../is-finite-number/is-finite-number';

/** Brand for the positive number type. */
export type PositiveNumberBrand = 'positiveNumber';

/** Checks if a value is a positive number. */
export function isPositiveNumber(input: unknown): input is number {
  return isFiniteNumber(input) && input > 0;
}