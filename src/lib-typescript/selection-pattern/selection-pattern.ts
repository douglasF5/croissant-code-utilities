// LANGUAGE DEFINITION
// Inspired by Regular Expressions.
// + represents one selection
// \s represents a non-selection
// {2} quantifies the preceeding pattern

export const selectionPattern = '\\s+{2}';
const items = ['A', 'B', 'C', 'D', 'E'];

// function isSelectionPattern

function expandPattern(pattern: string) {
  let characterSeen: string | null = null;

  const expandedArray = pattern
    .replaceAll(/\\|\{|\}/g, '')
    .split('')
    .reduce((partialResult, char) => {
      if (char === '+' || char === 's') {
        characterSeen = char;
        return [...partialResult, char];
      }

      if (Number.isInteger(Number(char))) {
        const patternSequence = new Array(Number(char) - 1).fill(characterSeen);

        return [...partialResult, ...patternSequence];
      }

      return partialResult;
    }, [] as string[])
    .map((char) => (char === '+' ? 1 : 0));

  return expandedArray;
}

export const test = expandPattern(selectionPattern);

function getSelected(pattern: string, collection: string[]) {
  const expandedPattern = expandPattern(pattern);

  const result = collection.filter((_, index) => {
    const idx = index % expandedPattern.length;
    return expandedPattern[idx] === 1;
  });

  return result;
}

export const selected = getSelected(selectionPattern, items);
