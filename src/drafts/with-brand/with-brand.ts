import type { Branded, BrandLookup } from '../branded/branded';
import type { TypePredicate } from '../type-predicate/type-predicate';

/** Applies a type predicate to a value and brands the validated type. */
export function withBrand<T, B extends string>(input: unknown, predicate: TypePredicate<T>): input is Branded<T, B> {
  return predicate(input);
}

/** Applies a type predicate to a value and brands the validated type. */
export function withBrandLookup<T, B extends string>(input: unknown, predicate: TypePredicate<T>): input is BrandLookup<T, B> {
  return predicate(input);
}

/** It returns a branded type predicate. */
export function brandPredicate<T, B extends string>(predicate: TypePredicate<T>) {
  return (input: unknown): input is Branded<T, B> => predicate(input);
}