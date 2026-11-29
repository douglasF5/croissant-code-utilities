/** Checks if a value is of type bigint. */
export function isBigInt(value: unknown): value is bigint {
  return typeof value === 'bigint';
}