/** Brand for the finite number type. */
export type FiniteNumberBrand = 'finiteNumber';

/** Checks if a value is a finite number. It excludes NaN, Infinity, and -Infinity. */
export function isFiniteNumber(input: unknown): input is number {
  return Number.isFinite(input);
}