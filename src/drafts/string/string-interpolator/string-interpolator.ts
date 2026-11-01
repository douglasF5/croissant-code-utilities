export function interpolate(variables: string[], string: string) {
  if (variables.length === 0) return string;

  const stringParts = string.split(/_value_\d*/);

  console.log(stringParts);

  let finalString = '';

  stringParts.forEach((part, index) => {
    if (index === stringParts.length - 1) return;
    finalString += part + variables[index];
  });

  return finalString;
}

const variablePlaceholderPrefix = '_value_';

export function marker(variableIndex?: number) {
  return variableIndex === undefined
    ? variablePlaceholderPrefix
    : variablePlaceholderPrefix + String(variableIndex);
}

// The first value is _value_1 and the second is _value_2
