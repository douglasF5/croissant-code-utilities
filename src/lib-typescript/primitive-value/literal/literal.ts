import type { PrimitiveValue } from "../is-primitive/is-primitive";

/** Type guard that checks a value against a list of literal values. */
export function isLiteral<const T extends readonly PrimitiveValue[]>(
  input: unknown,
  ...literalValues: T
): input is T[number] {
  return literalValues.some(literal => Object.is(input, literal));
}
/** This factory Returns a type guard that checks a value against a list of literal values. */
export function literal<const T extends readonly PrimitiveValue[]>(...literalValues: T) {
  return (input: unknown): input is T[number] => isLiteral(input, ...literalValues);
}
