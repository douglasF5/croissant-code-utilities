import type { PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';

/** Mapping between type predicates and the values each function checks. */
type TupleOf<T extends readonly PredicativeGuard<unknown>[]> = {
  [K in keyof T]: T[K] extends PredicativeGuard<infer U> ? U : never;
};

/** Checks if a value is tuple: an array with well-known length and types. */
export function isTupleOf<P extends readonly PredicativeGuard<unknown>[]>(
  input: unknown,
  ...predicates: P
): input is TupleOf<P> {
  return Array.isArray(input)
    && input.length === predicates.length
    && predicates.every((predicate, index) => Object.hasOwn(input, index) && predicate(input[index]));
}
