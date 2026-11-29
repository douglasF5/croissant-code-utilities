import type { Callable } from '../../function/callable/callable';

/** Returns the index and value of the first element in the array where predicate is true, and null otherwise. */
export function findInArray<T>(array: T[], predicateFn: Callable<[index: number], boolean>) {
  let $entry: [index: number, T] | null = null;
  for (let $i = 0; $i < array.length; $i++) {
    if (predicateFn($i)) {
      $entry = [$i, array[$i]];
      break;
    }
  }
  return $entry as [index: number, T] | null;
}