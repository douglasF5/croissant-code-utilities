import { divideWithRemainder } from '../../math/integer-division/integer-division';
import { isOkResult } from '../../result/result';
import { isEmptyArray } from '../is-empty-array/is-empty-array';

/** Split an array into smaller sized chunks. */
export function chunkArray<T>(array: T[], chunkSize: number): T[][] {
  const normalizedChunkSize = Math.abs(Math.round(chunkSize));
  if (normalizedChunkSize === 0 || isEmptyArray(array)) return [];

  const newArrayLength = divideWithRemainder(array.length, normalizedChunkSize);

  if (isOkResult(newArrayLength)) {
    return Array.from(
      { length: newArrayLength.content.quocient },
      (_, index) => {
        const start = index * normalizedChunkSize;
        const end = start + normalizedChunkSize;
        return array.slice(start, end);
      }
    );
  }

  return [];
}

// const result = [];
// for (let i = 0; i < array.length; i += n) {
//   result.push(array.slice(i, i + n));
// }
