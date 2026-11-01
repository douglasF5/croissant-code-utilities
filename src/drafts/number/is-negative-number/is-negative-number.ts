import type { OptionalBrand } from '../../branded/branded';
import { isFiniteNumber } from '../is-finite-number/is-finite-number';

type NegativeNumberBrand = 'negativeNumber';

/** Checks if a value is a negative number. It can be optionally branded. */
export function isNegativeNumber<B extends NegativeNumberBrand | void = void>(value: number): value is OptionalBrand<number, B> {
  return isFiniteNumber(value) && value < 0;
}