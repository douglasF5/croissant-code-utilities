// Union
/** Combines all elements from multiple sets into a target set. The target set is mutated. */
export function mergeSets$<T>($targetSet: Set<T>, ...sets: Set<T>[]) {
  for (const set of sets) {
    for (const element of set) {
      $targetSet.add(element);
    }
  }
}

/** Combines all elements from multiple sets into a new set. */
export function toMergedSet<T>(...sets: Set<T>[]) {
  const $targetSet = new Set<T>();
  for (const set of sets) {
    for (const element of set) {
      $targetSet.add(element);
    }
  }
  return $targetSet;
}

// Intersection
/** Creates a new set with elements that belong to two given sets at the same time. */
export function setIntersection<T>(setA: Set<T>, setB: Set<T>) {
  const $set = new Set<T>();
  for (const element of setA) {
    if (setB.has(element)) $set.add(element);
  }
  return $set;
}

// Difference
/** Creates a new set with elements that belong in one of the two sets but not in the other. */
export function setDifference<T>(setA: Set<T>, setB: Set<T>) {
  const $set = new Set<T>();
  for (const element of setA) {
    if (!setB.has(element)) {
      $set.add(element);
    }
  }
  return $set;
}

/** Creates a new set with elements that do not belong to either set at the same time. */
export function setSymmetricDifference<T>(setA: Set<T>, setB: Set<T>) {
  const $set = new Set<T>();
  for (const value of setA) {
    if (!setB.has(value)) {
      $set.add(value);
    }
  }
  for (const value of setB) {
    if (!setA.has(value)) {
      $set.add(value);
    }
  }
  return $set;
}
