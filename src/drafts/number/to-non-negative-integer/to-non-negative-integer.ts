import {
  toErrorResult,
  toOkResult,
  type Result,
} from '../../result/result';

const CANNOT_PARSE_VALUES = 'Cannot parse NaN or Infinity' as const;

/** Converts a number into a non-negative integer. It doesn't handle infinity nor NaN. */
export function toNonNegativeInteger(
  value: number
): Result<number, typeof CANNOT_PARSE_VALUES> {
  if (Number.isFinite(value)) {
    return toOkResult(Math.abs(Math.trunc(value)));
  }

  return toErrorResult(CANNOT_PARSE_VALUES);
}
