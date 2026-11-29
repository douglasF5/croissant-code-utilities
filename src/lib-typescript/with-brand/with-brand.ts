import type { Branded, BrandLookup } from '../branded/branded';
import { isSymbol } from '../symbol/is-symbol/is-symbol';
import type { TypePredicate } from '../type-predicate/type-predicate';

/** Applies a type predicate to a value and brands the validated type. */
export function withBrand<B extends BrandLookup<unknown, string>>(input: unknown, predicate: TypePredicate<B['raw']>): input is B['brand'] {
  return predicate(input);
}

/** Applies a type predicate to a value and brands the validated type. */
export function withBrandLookup<B extends BrandLookup<unknown, string>>(input: unknown, predicate: TypePredicate<B['raw']>): input is B {
  return predicate(input);
}

/** It returns a branded type predicate. */
export function brandPredicate<T, B extends string>(predicate: TypePredicate<T>) {
  return (input: unknown): input is Branded<T, B> => predicate(input);
}