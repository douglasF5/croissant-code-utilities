import { isBetween } from '../../number/is-between/is-between';
import { isNaturalInteger } from '../../number/is-natural-integer/is-natural-integer';

/** Moves an element to a different index in the provided array in place. It returns true if the element was repositioned in the array, otherwise, false. */
export function repositionInArray$<T>($array: T[], fromIndex: number, toIndex: number) {
  if ($array.length === 0
    || !isNaturalInteger(fromIndex)
    || !isNaturalInteger(toIndex)
    || toIndex >= $array.length
    || fromIndex === toIndex
  ) return false;

  const [fromElement] = $array.splice(fromIndex, 1);
  $array.splice(toIndex, 0, fromElement);
  return true;
}

/** Moves an element from the original array to a different index in a new array. The copy performed is shallow. */
export function repositionInArray<T>(array: T[], fromIndex: number, toIndex: number) {
  if (array.length === 0
    || !isNaturalInteger(fromIndex)
    || !isNaturalInteger(toIndex)
    || toIndex >= array.length
    || fromIndex === toIndex
  ) return [...array];

  return array.map(((element, index) => {
    if (index === toIndex) return array[fromIndex];
    if (fromIndex < toIndex) {
      if (isBetween(index, fromIndex, toIndex)) return array[index + 1];
      return element;
    } else {
      if (isBetween(index, toIndex, fromIndex)) return array[index - 1];
      return element;
    }
  }));
}
