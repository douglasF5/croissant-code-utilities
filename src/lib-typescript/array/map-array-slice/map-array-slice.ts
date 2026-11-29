import { reduceArraySlice } from '../reduce-array-slice/reduce-array-slice';

/** Map over an array slice without having to produce intermediate arrays. */
export function mapArraySlice<T, R>(
  array: T[],
  mapper: (value: T, index: number) => R,
  startIndex: number,
  endIndex: number
) {
  return reduceArraySlice(array, ($draft, current, index) => {
    $draft.push(mapper(current, index));
    return $draft;
  }, [] as R[], [startIndex, endIndex]);
}
