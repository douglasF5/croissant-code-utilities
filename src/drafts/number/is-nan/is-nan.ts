import type { Branded, OptionalBrand } from '../../branded/branded';

/** Branded alias that represents the NaN constant. */
export type NaNBranded = Branded<number, 'nan'>;

/** Checks if a value is NaN. It can be optionally branded. */
export function isNaN<B extends 'NaN' | void = void>(input: unknown): input is OptionalBrand<number, B> {
  return Number.isNaN(input);
}