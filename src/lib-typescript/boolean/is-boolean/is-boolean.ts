/** Checks if a value is a boolean. */
export function isBoolean(input: unknown): input is boolean {
  return typeof input === 'boolean';
}