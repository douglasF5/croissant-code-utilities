import { isFiniteNumber } from '../is-finite-number/is-finite-number';

/** It returns the input itself if it is a finite number, otherwise, the provided default value. */
export function finiteNumberOr(input: unknown, defaultValue: number) {
  return isFiniteNumber(input) ? input : defaultValue;
}