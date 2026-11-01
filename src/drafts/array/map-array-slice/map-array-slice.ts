import { isNullish } from '../../nullability/is-nullish/is-nullish';

type MapArraySliceOptions<T, R> = {
  start: number;
  end?: number;
  mapper: (item: T, index: number) => R;
};

/** Map over an array slice without having to produce two new arrays in the process (the intermediate one created by calling .slice() and the result array created by the following .map()).
 *
 * This function combine both features and produces only one array at the end. */
export function mapArraySlice<T, R>(
  array: T[],
  options: MapArraySliceOptions<T, R>
) {
  // Case: array is empty
  if (array.length === 0) return [];

  // Step: resolve options
  const resolvedOptions = {
    start: Math.min(Math.max(options.start, 0), array.length),
    end: isNullish(options?.end)
      ? array.length
      : Math.min(Math.max(options.end, 0), array.length),
    mapper: options.mapper,
  };

  // Case: end is smaller than start
  if (resolvedOptions.end < resolvedOptions.start) return [];

  // Step: map over the array
  const $arrayResult: R[] = [];
  for (
    let $index = resolvedOptions.start;
    $index < resolvedOptions.end;
    $index++
  ) {
    const originalItem = array[$index];
    if (!isNullish(originalItem)) {
      $arrayResult.push(resolvedOptions.mapper(originalItem, $index));
    }
  }

  return $arrayResult;
}
