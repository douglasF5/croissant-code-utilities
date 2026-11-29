
import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { isEmptyString } from '../is-empty-string/is-empty-string';
import type { NonEmptyString } from '../is-non-empty-string/is-non-empty-string';

/** Represent strings with snake_case. */
export type SnakeCase<S extends string> = S extends `${infer Head}${infer Tail}`
  ? Tail extends Uncapitalize<Tail>
  ? `${Lowercase<Head>}${SnakeCase<Tail>}`
  : `${Lowercase<Head>}_${SnakeCase<Uncapitalize<Tail>>}`
  : S;


// FROM snake_case
/** Convert strings from snake_case to camelCase */
export const snakeToCamelCase = (input: NonEmptyString) => {
  if (isEmptyString(input)) return '';
  return input
    .toLowerCase()
    .split('_')
    .map((word, index) => {
      if (index === 0) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
};

/** Convert strings from snake_case to PascalCase */
export const snakeToPascalCase = (input: NonEmptyString) => {
  if (isEmptyString(input)) return '';
  return input
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
};

/** Convert strings from snake_case to kebab-case */
export const snakeToKebabCase = (input: NonEmptyString) => {
  if (isEmptyString(input)) return '';
  return input.toLowerCase().replaceAll('_', '-');
};

// FROM camelCase
/** Convert strings from camelCase to PascalCase */
export function camelToPascalCase(input: NonEmptyString) {
  if (isEmptyString(input)) return '';
  return !isNullish(input[0]) ? input[0].toUpperCase() + input.slice(1) : '';
}

/** Convert strings from camelCase to snake_case */
export function camelToSnakeCase(input: NonEmptyString) {
  if (isEmptyString(input)) return '';
  return input.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
}

/** Convert strings from camelCase to kebab-case */
export function camelToKebabCase(input: NonEmptyString) {
  if (isEmptyString(input)) return '';
  return input.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

// FROM kebab-case
/** Convert strings from kebab-case to camelCase */
export function kebabToCamelCase(input: NonEmptyString) {
  if (isEmptyString(input)) return '';
  return input
    .split('-')
    .map((part, index) => {
      return index > 0 ? part.slice(0, 1).toUpperCase() + part.slice(1) : part;
    })
    .join('');
}
