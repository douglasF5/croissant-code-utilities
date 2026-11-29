import { reduceArraySlice } from '../reduce-array-slice/reduce-array-slice';

/** Filter values in an array slice without having to produce intermediate arrays. */
export function filterArraySlice<T>(
  array: T[],
  filter: (value: T, index: number) => boolean,
  startIndex: number,
  endIndex: number
) {
  return reduceArraySlice(array, ($draft, current, index) => {
    if (filter(current, index)) {
      $draft.push();
    }
    return $draft;
  }, [] as T[], [startIndex, endIndex]);
}
