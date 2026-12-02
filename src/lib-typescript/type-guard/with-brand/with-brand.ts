import type { Branded, BrandLookup } from "../../branded/branded";
import type { PredicativeGuard } from "../predicative-guards/predicative-guards";

/** It brands the type predicate of a type guard. */
export function withBrand<B extends BrandLookup<unknown, string>>(
  input: unknown,
  typeGuard: PredicativeGuard<B['raw']>
): input is B['brand'] {
  return typeGuard(input);
}
/** It brands the type predicate of a type guard using a brand lookup. */
export function withBrandLookup<B extends BrandLookup<unknown, string>>(
  input: unknown,
  typeGuard: PredicativeGuard<B['raw']>
): input is B {
  return typeGuard(input);
}
/** It returns a branded type guard. */
export function brandPredicate<B extends BrandLookup<unknown, string>>(typeGuard: PredicativeGuard<B['raw']>) {
  return (input: unknown): input is B => typeGuard(input);
}
