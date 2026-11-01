export type ChainedIteratorOutput<T> = {
  value: T | null | undefined;
  arrayIndex: number;
  localValueIndex: number | null;
};

/** A generator function that takes multiple arrays and iterate over them sequentially yielding one value at a time until all arrays have been iterated over.  */
export function* toChainedGenerator<T = unknown>(
  ...arrays: Array<Array<T>>
): Generator<ChainedIteratorOutput<T>, void, T> {
  for (let $arrayIndex = 0; $arrayIndex < arrays.length; $arrayIndex++) {
    const currentArray = arrays[$arrayIndex];

    if (currentArray === undefined) {
      yield {
        value: null,
        arrayIndex: $arrayIndex,
        localValueIndex: null,
      };
      return;
    }

    for (
      let $localValueIndex = 0;
      $localValueIndex < currentArray.length;
      $localValueIndex++
    ) {
      yield {
        value: currentArray[$localValueIndex],
        arrayIndex: $arrayIndex,
        localValueIndex: $localValueIndex,
      };
    }
  }
}
