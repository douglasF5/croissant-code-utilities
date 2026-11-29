export const marker = '_m_';

/** Interpolates string variables. */
export function interpolateStrings(variables: string[], template: string) {
  if (variables.length === 0) return template;
  const stringParts = template.split(/_m_/);
  let $string = '';
  if (stringParts.length === 0) return $string;
  stringParts.forEach((part, index) => {
    if (index === stringParts.length - 1) return;
    $string += part + variables[index];
  });

  return $string;
}
