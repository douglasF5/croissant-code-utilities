import { isNullish } from '../../nullability/is-nullish/is-nullish';

export function groupBy<I, K extends string = string>(
  array: I[],
  getGroup: (input: I, index: number) => string
): Record<K, I[]> {
  const groupedMap = array.reduce((partialResult, currentItem, index) => {
    const group = getGroup(currentItem, index) as K;

    if (group in partialResult) {
      if (!isNullish(partialResult[group])) {
        partialResult[group].push(currentItem);
      }
    } else {
      partialResult[group] = [currentItem];
    }

    return partialResult;
  }, {} as Record<K, I[]>);

  return groupedMap;
}
