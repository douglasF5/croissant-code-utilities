import type { Branded } from '../../branded/branded';

type NumericString = Branded<string, 'numericString'>;
/** Checks if a string only contains numeric digits. */
export function isNumericString(value: string): value is NumericString {
  return /^\d*$/.test(value) && !isNaN(Number(value));
}