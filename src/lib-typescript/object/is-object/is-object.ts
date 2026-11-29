/** Checks if a value is an object. It exludes null, but includes all other types of objects. */
export function isObject(input: unknown): input is object {
  return typeof input === 'object' && input !== null;
}
