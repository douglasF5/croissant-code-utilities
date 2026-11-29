/** Semantic alias for an empty string. */
export type EmptyString = '';

/** Checks if a value is an empty string. This can be used as a type guard. */
export function isEmptyString(value: unknown): value is EmptyString {
  return typeof value === 'string' && value === '';
}