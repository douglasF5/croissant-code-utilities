// Utility for creating numeric ranges.

import { isNullish } from '../nullability/is-nullish/is-nullish';

type RangeOptions = {
  /** Must be a non-zero number. */
  step: number;
  startInclusive: boolean;
  endInclusive: boolean;
};

/** Creates an array based on a specified range. */
export function range(
  /** Must be smaller than or equal to the end. */
  start: number,
  /** Must be greater than or equal to the start. */
  end: number,
  options?: Partial<RangeOptions>
) {
  // Step: resolve options
  const resolvedOptions: RangeOptions = {
    step: !isNullish(options?.step) && options.step !== 0 ? options.step : 1,
    startInclusive: options?.startInclusive ?? true,
    endInclusive: options?.endInclusive ?? false,
  };

  // Step: normalize boundaries
  const normalizedBoundaries = {
    start: resolvedOptions.startInclusive
      ? Math.round(start)
      : Math.round(start) + 1,
    end: resolvedOptions.endInclusive ? Math.round(end) : Math.round(end) - 1,
  };

  // Case: boundaries are the same
  if (normalizedBoundaries.start === normalizedBoundaries.end)
    return [normalizedBoundaries.start];

  // Case: start is greater than end
  if (normalizedBoundaries.start > normalizedBoundaries.end) return [];

  // Step: generate range
  let $range: number[] = [];

  for (
    let $value = normalizedBoundaries.start;
    $value <= normalizedBoundaries.end;
    $value += resolvedOptions.step
  ) {
    $range.push($value);
  }

  return $range;
}
