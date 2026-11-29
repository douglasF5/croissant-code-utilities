/** Checks if a value is of type symbol. */
export function isSymbol(value: unknown): value is symbol {
  return typeof value === 'symbol';
}