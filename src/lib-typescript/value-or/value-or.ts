import type { PredicativeGuard } from "../type-guard/predicative-guards/predicative-guards";

/** Type narrower function that returns the input itself when it passes the type guard, otherwise, the provided default value. */
export function valueOr<T>(input: unknown, typeGuard: PredicativeGuard<T>, defaultValue: T) {
  return typeGuard(input) ? input : defaultValue;
}
