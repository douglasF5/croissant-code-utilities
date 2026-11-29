import { wrapInResult } from '../../result/result';

/** Converts a number to a positive value. It handles +0, -0, Infinity, and -Infinity. It doesn't handle NaN. */
export function toPositiveOf(input: number) {
  if (Number.isNaN(input)) return wrapInResult(false, 'Cannot parse NaN' as const);
  if (input === Infinity || input >= 0) return wrapInResult(true, input);
  return wrapInResult(true, input * -1);
}
