import type { OptionalBrand } from '../../branded/branded';
import { isFiniteNumber } from '../is-finite-number/is-finite-number';

type PositiveNumberBrand = 'positiveNumber';

/** Checks if a value is a positive number. It can be optionally branded. */
export function isPositiveNumber<B extends PositiveNumberBrand | void = void>(value: number): value is OptionalBrand<number, B> {
  return isFiniteNumber(value) && value > 0;
}