import { isEmptyArray } from '../is-empty-array/is-empty-array';

/** Divide an array sequentially into smaller arrays of fixed lenghts. */
export function chunkArray<T>(array: Array<T>, chunkSize: number) {
  const size = Math.abs(Math.round(chunkSize));
  if (size === 0 || isEmptyArray(array)) return [];
  let $result: T[][] = [];
  for (let $i = 0; $i < array.length; $i += size) {
    $result.push(array.slice($i, Math.min($i + size, array.length)));
  }
  return $result;
}
