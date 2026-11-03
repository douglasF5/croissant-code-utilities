/** Brand for the integer number type. */
export type IntegerNumberBrand = 'integerNumber';

/** Checks if a value is an integer. */
export function isInteger(input: unknown): input is number {
  return Number.isInteger(input);
}