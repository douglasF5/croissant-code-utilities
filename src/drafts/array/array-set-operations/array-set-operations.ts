// Set algebra operations for arrays

/** Combine all elements from two different arrays into a new one. This makes a shallow copy of both arrays. */
export function arrayUnion<T>(arrayA: T[], arrayB: T[]) {
  return [...arrayA, ...arrayB];
}

/** Create a new array with elements that belong to two given arrays at the same time. */
export function arrayIntersection<T>(arrayA: T[], arrayB: T[]) {
  let transformedArray: T[] = [];

  for (let item of arrayA) {
    const match = arrayB.find((value) => value === item);
    if (match !== undefined) {
      transformedArray.push(item);
    }
  }

  return transformedArray;
}

/** Create a new array with elements that belong to one of the two arrays but not in the other. */
export function arrayDifference<T>(arrayA: T[], arrayB: T[]) {
  let transformedArray: T[] = [];

  for (let item of arrayA) {
    const match = arrayB.find((value) => value === item);
    if (match === undefined) {
      transformedArray.push(item);
    }
  }

  return transformedArray;
}

/** Create a new array with elements that do not belong to both arrays at the same time. */
export function arraySymetricDifference<T>(arrayA: T[], arrayB: T[]) {
  let transformedArray: T[] = [];

  for (let item of arrayA) {
    const match = arrayB.find((value) => value === item);
    if (match === undefined) {
      transformedArray.push(item);
    }
  }

  for (let item of arrayB) {
    const match = arrayA.find((value) => value === item);
    if (match === undefined) {
      transformedArray.push(item);
    }
  }

  return transformedArray;
}
