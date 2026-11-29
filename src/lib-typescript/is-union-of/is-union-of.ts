import type { TypePredicate } from '../type-predicate/type-predicate';

/** Type union based on a list of type predicates. */
type UnionOf<T extends readonly TypePredicate<unknown>[]> = {
  [K in keyof T]: T[K] extends TypePredicate<infer U> ? U : never;
}[number];

/** Narrows a value's type based on an array of predicates. */
export function isUnionOf<P extends readonly TypePredicate<unknown>[]>(
  input: unknown,
  ...predicates: P
): input is UnionOf<P> {
  return Array.isArray(input)
    && input.length === predicates.length
    && predicates.every((predicate, index) => Object.hasOwn(input, index) && predicate(input[index]));
}