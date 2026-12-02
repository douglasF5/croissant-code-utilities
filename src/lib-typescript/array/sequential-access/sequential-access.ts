import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { isBetween } from '../../number/is-between/is-between';
import { isFiniteNumber } from '../../number/is-finite-number/is-finite-number';
import { toNaturalInteger } from '../../number/to-natural-integer/to-natural-integer';
import { valueOr } from '../../value-or/value-or';

/** It describes the configuration for accessing values from an array sequentially. */
type SequentialAccessDescriptor = Readonly<{
  startIndex: number;
  shouldCycle: boolean;
  get currentIndex(): number | null;
  setCurrentIndex: (index: number | null) => void;
}>;

/** It creates an object that describes the configuration for accessing values from an array sequentially. */
export function createSequentialAccessDescriptor(startIndex = 0, shouldCycle = false): SequentialAccessDescriptor {
  let $currentIndex: number | null = startIndex;
  return Object.freeze({
    startIndex,
    shouldCycle,
    get currentIndex() {
      return $currentIndex;
    },
    setCurrentIndex(index: number | null) {
      $currentIndex = index;
    }
  });
}

/** It access the element at a given index in an array while still supporting sequential access. */
export function getAt<T>(index: number, array: T[], sequentialDescriptor: SequentialAccessDescriptor) {
  const normalizedTargetIndex = valueOr(toNaturalInteger(index), isFiniteNumber, 0);
  if (isBetween(normalizedTargetIndex, 0, array.length - 1)) {
    sequentialDescriptor.setCurrentIndex(normalizedTargetIndex);
    return array[normalizedTargetIndex];
  }
  sequentialDescriptor.setCurrentIndex(null);
  return;
}

/** It access the next element in an array from the last element accessed. */
export function next<T>(array: T[], sequentialDescriptor: SequentialAccessDescriptor) {
  const nextIndex = isNullish(sequentialDescriptor.currentIndex)
    ? 0
    : sequentialDescriptor.currentIndex + 1;

  if (nextIndex < array.length) {
    sequentialDescriptor.setCurrentIndex(nextIndex);
    return array[nextIndex];
  }

  if (sequentialDescriptor.shouldCycle) {
    sequentialDescriptor.setCurrentIndex(0);
    return array[0];
  }

  sequentialDescriptor.setCurrentIndex(null);
  return;
}

/** It access the previous element in an array from the last element accessed. */
export function previous<T>(array: T[], sequentialDescriptor: SequentialAccessDescriptor) {
  const previousIndex = isNullish(sequentialDescriptor.currentIndex)
    ? array.length - 1
    : sequentialDescriptor.currentIndex - 1;

  if (previousIndex >= 0) {
    sequentialDescriptor.setCurrentIndex(previousIndex);
    return array[previousIndex];
  }

  if (sequentialDescriptor.shouldCycle) {
    sequentialDescriptor.setCurrentIndex(array.length - 1);
    return array.at(-1);
  }

  sequentialDescriptor.setCurrentIndex(null);
  return;
}
