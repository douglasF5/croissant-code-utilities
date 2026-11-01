import { loop } from '../loop/loop';

/** Loop a give number of times and output an array. */
export function loopToArray<Value>(
  loopMaxCount: number,
  mapper: (index: number) => Value
) {
  const $resultArray: Value[] = [];
  loop(loopMaxCount, (currentCount) => {
    const value = mapper(currentCount - 1);
    $resultArray.push(value);
  });
  return $resultArray;
}
