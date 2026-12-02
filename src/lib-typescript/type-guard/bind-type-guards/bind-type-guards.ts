import type { ComposedPredicativeGuard, PredicativeGuard, PredicativeGuardFor } from "../predicative-guards/predicative-guards";

/** Factory that binds a list of type guards to a composed type guard and returns a new guard function. */
export function bindTypeGuards<T, V extends readonly unknown[]>(
  composedTypeGuard: ComposedPredicativeGuard<T, V>,
  ...typeGuards: PredicativeGuardFor<V>
): PredicativeGuard<T> {
  return (input: unknown): input is T => composedTypeGuard(input, ...typeGuards);
}
