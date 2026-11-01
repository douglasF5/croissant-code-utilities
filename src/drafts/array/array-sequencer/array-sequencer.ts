import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { isBetween } from '../../number/is-between/is-between';

export type ArraySequencer<T> = {
  values: T[];
  next: () => T | undefined;
  previous: () => T | undefined;
};

type ArraySequencerOptions = {
  shouldCycle: boolean;
  startIndex: number;
};

/** Wrap arrays in an object that allows for layzily accessing elements in sequence. */
export function createArraySequencer<T>(
  array: T[],
  options?: Partial<ArraySequencerOptions>
): ArraySequencer<T> {
  // Step: resolve options
  const resolvedOptions: ArraySequencerOptions = {
    shouldCycle: options?.shouldCycle ?? false,
    startIndex:
      !isNullish(options?.startIndex) &&
        isBetween(options.startIndex, 0, array.length)
        ? options.startIndex
        : 0,
  };

  let $currentIndex: number | null = null;

  // Step: return plain object with specified methods and data
  return {
    next: () => {
      // Case: current index pointer is not initialized
      if (isNullish($currentIndex)) {
        $currentIndex = resolvedOptions.startIndex;
        return array[resolvedOptions.startIndex];
      }

      // Case: current index is equal to or greater than the last index in the array
      if ($currentIndex >= array.length - 1) {
        // Case: should cycle – go back to first index
        if (resolvedOptions.shouldCycle) {
          $currentIndex = 0;
          return array[$currentIndex];
        }
        // Case: don't cycle – don't increment the current index pointer, instead, set it to the last index + 1 so it always returns undefined
        $currentIndex = array.length;
        return array[$currentIndex];
      }

      // Case: current index is within boundaries
      // Step: increment current index pointer
      $currentIndex++;
      return array[$currentIndex];
    },
    previous: () => {
      // Case: current index pointer is not initialized
      if (isNullish($currentIndex)) {
        $currentIndex = resolvedOptions.startIndex;
        return array[resolvedOptions.startIndex];
      }

      // Case: current index is less than or equal to the first index in the array
      if ($currentIndex <= 0) {
        // Case: should cycle – go to the last index
        if (resolvedOptions.shouldCycle) {
          $currentIndex = array.length - 1;
          return array[$currentIndex];
        }
        // Case: don't cycle – don't decrement the current index pointer, instead, set it to the first index - 1 so it always returns undefined
        $currentIndex = -1;
        return array[$currentIndex];
      }

      // Case: current index is within boundaries
      // Step: decrement current index pointer
      $currentIndex--;
      return array[$currentIndex];
    },
    values: array,
  };
}
