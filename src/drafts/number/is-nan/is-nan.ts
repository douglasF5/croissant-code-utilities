import type { Branded } from '../../branded/branded';

/** Brand for the NaN type. */
export type NaNBrand = 'NaN';

/** Branded alias that represents the NaN constant. */
export type NaNBranded = Branded<number, NaNBrand>;

/** Checks if a value is NaN. */
export function isNaN(input: unknown): input is number {
  return Number.isNaN(input);
}