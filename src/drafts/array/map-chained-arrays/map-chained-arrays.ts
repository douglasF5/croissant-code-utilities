import { isNullish } from '../../nullability/is-nullish/is-nullish';
import type { ChainedIteratorOutput } from '../../to-chained-generator/to-chained-generator';

/** Maps over multiple arrays sequentially without merging them upfront. It leverages arrays chained by a generator function. */
export function mapChainedArrays<T = unknown, R = unknown>(
  chainedArraysIterable: Iterable<ChainedIteratorOutput<T>>,
  mapper: (
    value: T,
    localValueindex: number,
    globalValueindex: number,
    arrayIndex: number
  ) => R
) {
  let $globalValueIndex = 0;
  const $mapArray: R[] = [];

  for (const item of chainedArraysIterable) {
    if (!isNullish(item.value) && !isNullish(item.localValueIndex)) {
      const result = mapper(
        item.value,
        item.localValueIndex,
        $globalValueIndex,
        item.arrayIndex
      );

      $mapArray.push(result);
      $globalValueIndex++;
    }
  }

  return $mapArray;
}
