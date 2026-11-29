import type { PrimitiveValue } from '../is-primitive/is-primitive';

/** Checks a value against a list of literal values. */
export function isLiteral<const T extends readonly PrimitiveValue[]>(
  input: unknown,
  ...literals: T
): input is T[number] {
  return literals.some(literal => Object.is(input, literal));
}

/** Returns a type predicate that checks a value against a list of literal values. */
export function literal<const T extends readonly PrimitiveValue[]>(...literalValues: T) {
  return (input: unknown): input is T[number] => isLiteral(input, ...literalValues);
}