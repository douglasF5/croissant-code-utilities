/** Checks if a value is of type string. */
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}