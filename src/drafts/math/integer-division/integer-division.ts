import type { NaNBranded } from '../../number/is-nan/is-nan';

/** Performs a division operation and returns a result object with the quocient and the remainder. Results are always integers. */
export function divideWithRemainder(dividend: number, divisor: number) {
  // == divison is 0
  if (divisor === 0) return NaN as NaNBranded;
  // == divisor is different than 0
  const remainder = dividend % divisor;
  return [(dividend - remainder) / divisor, remainder] as const;
}
