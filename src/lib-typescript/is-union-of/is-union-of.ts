import type { PredicativeGuardFor } from '../type-guard/predicative-guards/predicative-guards';

/** Type guard that narrows a value's type based on an array of type guard functions. */
export function isUnionOf<V extends readonly unknown[]>(
  input: unknown,
  ...typeGuards: PredicativeGuardFor<V>
): input is V[number] {
  return Array.isArray(input)
    && input.length === typeGuards.length
    && typeGuards.every((predicate, index) => Object.hasOwn(input, index) && predicate(input[index]));
}
