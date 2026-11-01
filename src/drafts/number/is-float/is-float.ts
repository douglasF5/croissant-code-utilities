import type { OptionalBrand } from '../../branded/branded';
import { isFiniteNumber } from '../is-finite-number/is-finite-number';
import { isInteger } from '../is-integer/is-integer';

type FloatNumberBrand = 'floatNumber';

/** Checks if a value is an float number. It can be optionally branded. */
export function isFloat<B extends FloatNumberBrand | void = void>(value: number): value is OptionalBrand<number, B> {
  if (isFiniteNumber(value) && !isInteger(value)) {
    return Math.trunc(value) === value;
  }
  return false;
}