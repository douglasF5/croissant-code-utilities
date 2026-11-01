// Set algebra operations for sets

/** Combine all elements from two different sets into a new one. This makes a shallow copy of both sets. */
export function setUnion<T>(setA: Set<T>, setB: Set<T>) {
  return new Set<T>([...setA, ...setB]);
}

/** Create a new set with elements that belong to two given sets at the same time. */
export function setIntersection<T>(setA: Set<T>, setB: Set<T>) {
  const transformedSet = new Set<T>();

  for (const value of setA) {
    if (setB.has(value)) transformedSet.add(value);
  }

  return transformedSet;
}

/** Create a new set with elements that belong to one of the two sets but not in the other. */
export function setDifference<T>(setA: Set<T>, setB: Set<T>) {
  const transformedSet = new Set<T>();

  for (const value of setA) {
    if (!setB.has(value)) {
      transformedSet.add(value);
    }
  }

  return transformedSet;
}

/** Create a new set with elements that do not belong to both set at the same time. */
export function setSymmetricDifference<T>(setA: Set<T>, setB: Set<T>) {
  const transformedSet = new Set<T>();

  for (const value of setA) {
    if (!setB.has(value)) {
      transformedSet.add(value);
    }
  }

  for (const value of setB) {
    if (!setA.has(value)) {
      transformedSet.add(value);
    }
  }

  return transformedSet;
}
