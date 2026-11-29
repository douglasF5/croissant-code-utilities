import { isNullish } from '../../nullability/is-nullish/is-nullish';

// Union
/** Combines all elements from multiple arrays into a target array. The target array is mutated. */
export function mergeArrays$<T>($targetArray: T[], ...arrays: T[][]) {
  arrays.forEach(array => $targetArray.push(...array));
}

/** Combines all elements from multiple arrays into a new array. */
export function toMergedArray<T>(...arrays: T[][]) {
  const $targetArray: T[] = [];
  arrays.forEach(array => $targetArray.push(...array));
  return $targetArray;
}

// Intersection
/** Creates a new array with elements that belong to two given arrays at the same time. */
export function arrayIntersection<T>(arrayA: T[], arrayB: T[], predicateFn?: (elementA: T, elementB: T) => boolean) {
  let $array: T[] = [];
  for (let elementA of arrayA) {
    if (arrayB.some(elementB => isNullish(predicateFn)
      ? elementB === elementA
      : predicateFn(elementA, elementB)
    )) {
      $array.push(elementA);
    }
  }
  return $array;
}

// Difference
/** Creates a new array with elements that belong in one of the two arrays but not in the other. */
export function arrayDifference<T>(arrayA: T[], arrayB: T[], predicateFn?: (elementA: T, elementB: T) => boolean) {
  let $array: T[] = [];
  for (let elementA of arrayA) {
    if (arrayB.every(elementB => isNullish(predicateFn)
      ? elementB !== elementA
      : predicateFn(elementA, elementB)
    )) {
      $array.push(elementA);
    }
  }
  return $array;
}

/** Creates a new array with elements that do not belong in both arrays at the same time. */
export function arraySymetricDifference<T>(arrayA: T[], arrayB: T[], predicateFn?: (elementA: T, elementB: T) => boolean) {
  let $array: T[] = [];

  for (let elementA of arrayA) {
    if (arrayB.every(elementB => isNullish(predicateFn)
      ? elementB !== elementA
      : predicateFn(elementA, elementB)
    )) {
      $array.push(elementA);
    }
  }

  for (let elementB of arrayB) {
    if (arrayA.every(elementA => isNullish(predicateFn)
      ? elementA !== elementB
      : predicateFn(elementB, elementA)
    )) {
      $array.push(elementB);
    }
  }

  return $array;
}
