/** It represents a type guard function with type predicate annotation. */
export type PredicativeGuard<T> = (input: unknown) => input is T;
/** It maps a list of values to a list of their respective type guards. */
export type PredicativeGuardFor<T extends readonly unknown[]> = {
  [K in keyof T]: PredicativeGuard<T[K]>;
};
/** Infers a type `T` from a type predicate `input is T`. */
export type TypePredicateTarget<G> = G extends (input: unknown) => input is infer T ? T : never;
/** It represents a type guard function that takes in one or more type guards as parameters and compose them together. */
export type ComposedPredicativeGuard<T, V extends readonly unknown[]> = (
  input: unknown,
  ...typeGuards: PredicativeGuardFor<V>
) => input is T;
