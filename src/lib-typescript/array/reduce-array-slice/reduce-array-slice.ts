import { isFiniteNumber } from '../../number/is-finite-number/is-finite-number';
import { toNaturalInteger } from '../../number/to-natural-integer/to-natural-integer';
import { valueOr } from '../../value-or/value-or';

/** Reduces an array slice without producing intermediate arrays. */
export function reduceArraySlice<T, D>(
  array: T[],
  callbackFn: (draft: D, currentElement: T, index: number) => D,
  initialValue: D,
  sliceBoundaries: [number, number]
) {
  const lastIndex = array.length - 1;

  // - resolve slice boundaries
  const startIndex = Math.min(
    valueOr(toNaturalInteger(sliceBoundaries[0]), isFiniteNumber, 0),
    lastIndex);
  const endIndex = Math.min(
    valueOr(toNaturalInteger(sliceBoundaries[1]), isFiniteNumber, lastIndex),
    lastIndex);

  // == start index is greater than end index
  if (startIndex > endIndex) {
    return [].reduce(callbackFn, initialValue);
  }

  let $result = initialValue;
  for (let $i = startIndex; $i <= endIndex; $i++) {
    $result = callbackFn($result, array[$i], $i);
  }

  return $result;
}
