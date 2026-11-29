import { finiteNumberOr } from '../../number/finite-number-or/finite-number-or';
import { toNaturalInteger } from '../../number/to-natural-integer/to-natural-integer';

/** Moves an element to a different index in an array. It mutates the array. */
export function repositionInArray$<T>($array: T[], fromIndex: number, toIndex: number) {
  const startIndex = finiteNumberOr(toNaturalInteger(fromIndex), 0);
  const endIndex = finiteNumberOr(toNaturalInteger(toIndex), $array.length);
  if ($array.length === 0 || startIndex === endIndex) return;
  const [fromElement] = $array.splice(startIndex, 1);
  $array.splice(endIndex, 0, fromElement);
}

/** Moves an element to a different index in an array. It creates a shallow copy of the array. */
export function repositionInArray<T>(array: T[], fromIndex: number, toIndex: number) {
  const $array = [...array];
  repositionInArray$($array, fromIndex, toIndex);
  return $array;
}