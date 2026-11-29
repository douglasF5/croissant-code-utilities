import type { NaNBranded } from '../../number/is-nan/is-nan';

/** Performs a division operation and returns a result object with the quocient and the remainder. Results are always integers. */
export function divideWithRemainder(dividend: number, divisor: number): [quotient: number, remainder: number] | [NaNBranded, NaNBranded] {
  if (divisor === 0) return [NaN, NaN] as [NaNBranded, NaNBranded];
  const remainder = dividend % divisor;
  return [(dividend - remainder) / divisor, remainder] as const;
}
