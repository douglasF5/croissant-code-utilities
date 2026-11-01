import {
  toErrorResult,
  toOkResult,
  type Result,
} from '../../result/result';
import { isFiniteNumber } from '../is-finite-number/is-finite-number';
import type { NonPositiveNumber } from '../is-non-positive-number/is-non-positive-number';

const CANNOT_PARSE_NAN = 'Cannot parse NaN' as const;

/** Converts a number to a negative value. It handles +0, -0, Infinity, and -Infinity. It doesn't handle NaN. */
export function toNegativeOf(
  value: number
): Result<NonPositiveNumber, typeof CANNOT_PARSE_NAN> {
  if (isFiniteNumber(value)) {
    if (value === 0) return toOkResult(-0 as NonPositiveNumber);
    if (value < 0 || value === 0)
      return toOkResult(value as unknown as NonPositiveNumber);
    return toOkResult((value * -1) as NonPositiveNumber);
  }

  return toErrorResult(CANNOT_PARSE_NAN);
}

/** Converts a number to a negative value. It handles +0, -0, Infinity, and -Infinity. It doesn't handle NaN. */
export function toNegativeOfUnsafe(value: number) {
  if (value === 0) -0;
  if (value < 0 || value === 0) return value;
  return value * -1;
}
