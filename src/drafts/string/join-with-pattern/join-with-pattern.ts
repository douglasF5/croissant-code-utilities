import { invoke } from '../../invoke/invoke';

/**
 * Join strings by defining a pattern made of placeholders and separators.
 */
export function joinWithPattern(argsArray: any[], pattern: string) {
  // Case: Array is emtpy
  if (argsArray.length === 0) return '';

  // 1. Map elements to empty strings if they are not stringable
  const fragments = argsArray.map(String);

  // Case: Return if all elements are empty strings
  if (fragments.every((fragment) => fragment === '')) return '';

  // 2. Determine the number of placeholders
  const placeholders = pattern.match(/\$/g);

  // Case: Return if placeholders is empty
  if (placeholders === null) return '';

  // 3. Extract separators
  const separators = pattern
    .split(/\$/g)
    .filter((separator) => separator !== '');

  // Case: Join all fragments directly if there are no separators and return string
  if (separators.length === 0) return fragments.join('');

  // 4. Compose value
  let nextSeparatorIndex: number | null = 0;
  const resultString = placeholders.reduce((partialResult, _, currentIndex) => {
    const currentFragment = fragments[currentIndex];

    // Case: Handle first fragment
    if (currentIndex === 0) {
      // Return fragment only if valid
      return currentFragment === '' ? partialResult : currentFragment;
    }

    // Case: Subsequent fragments
    // 1. Define string value
    const result = invoke<string>(() => {
      // Case: Fragment is invalid
      if (currentFragment === '') return partialResult;

      // Case: Fragment is valid
      const separator =
        nextSeparatorIndex === null || partialResult === ''
          ? ''
          : separators[nextSeparatorIndex];
      return partialResult + separator + currentFragment;
    });

    // 2. Update next separator index
    // 2.1. Update only if it's not null
    if (nextSeparatorIndex !== null) {
      // New value is null if it equals the separators array length, otherwise, incremented by 1
      nextSeparatorIndex =
        nextSeparatorIndex === separators.length
          ? null
          : nextSeparatorIndex + 1;
    }
    // Last. Return result string
    return result;
  }, '');

  // Last. Return final string
  return resultString;
}

// Example usage
// joinStrings.withPattern(
//   [rangeData.rangeMin, rangeData.rangeMax, rangeData.rangeUoM],
//   '$ – $ $'
// );