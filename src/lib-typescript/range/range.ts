import { isFiniteNumber } from '../number/is-finite-number/is-finite-number';

/** It produces a sequence of values and pushes them into the provided array. */
export function rangeInto$<T>(
  lowerBoundary: number | null,
  upperBoundary: number,
  step: number | null,
  $array: T[],
  mapper: (count: number) => T
) {
  if (!isFiniteNumber(upperBoundary)) return;
  const _start = isFiniteNumber(lowerBoundary) ? lowerBoundary : 0;
  const _step = isFiniteNumber(step) ? Math.abs(step) : 1;
  const isAscending = _start < upperBoundary || _start === upperBoundary;

  for (
    let $c = _start;
    isAscending ? $c <= upperBoundary : $c >= upperBoundary;
    $c = isAscending ? $c + _step : $c - _step
  ) {
    $array.push(mapper($c));
  }
}

/** It produces a sequence of numbers and returns an array containing them. */
export function range(
  lowerBoundary: number,
  upperBoundary: number,
  step?: number,
) {
  const $array: number[] = [];
  rangeInto$(lowerBoundary, upperBoundary, step ?? 1, $array, c => c);
  return $array;
}

/** It produces a sequence of values and returns an array containing them. */
export function mappedRange<T>(
  lowerBoundary: number,
  upperBoundary: number,
  mapper: (count: number) => T,
  step?: number,
) {
  const $array: T[] = [];
  rangeInto$(lowerBoundary, upperBoundary, step ?? 1, $array, mapper);
  return $array;
}