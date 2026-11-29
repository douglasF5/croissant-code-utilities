import { isSomeMap } from '../../map/is-map/is-map';
import { isNullish } from '../../nullability/is-nullish/is-nullish';

/** It returns the plural of a word according to a lookup map or a pluralize function. */
export function getPluralOf(singularWord: string, count: number, reference: Map<string, string> | ((word: string) => string)) {
  if (Math.abs(count) !== 1) {
    if (isSomeMap(reference)) {
      const plural = reference.get(singularWord);
      return isNullish(plural) ? singularWord : plural;
    }
    return reference(singularWord);
  }
  return singularWord;
}

/** Common pluralize functions. */
export const pluralizers = {
  yToIes: (word: string) => word.replace(/y$/, 'ies'),
  onToA: (word: string) => word.replace(/on$/, 'a'),
  apendS: (word: string) => word + 's',
};