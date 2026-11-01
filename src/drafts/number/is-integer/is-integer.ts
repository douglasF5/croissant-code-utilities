import type { OptionalBrand } from '../../branded/branded';

type IntegerNumberBrand = 'integerNumber';

/** Checks if a value is an integer. It can be optionally branded. */
export function isInteger<B extends IntegerNumberBrand | void = void>(value: number): value is OptionalBrand<number, B> {
  return Number.isInteger(value);
}