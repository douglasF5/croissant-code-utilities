/** It represents a type predicate function. */
export type TypePredicate<T> = (input: unknown) => input is T;

/** It represents a type predicate function that takes in one or more type predicates as parameters. */
export type CompositeTypePredicate<T, P extends readonly TypePredicate<unknown>[]> = (input: unknown, ...predicates: P) => input is T;

/** It flattens composite type predicates into a single predicate function. It can be used standalone or inside composite predicates. Due to a TypeScript limitation, it's not recommended to nest function calls. Whenever you need to describe nested data structures, simply flatten the composite predicates manually by wrapping them in a thunk function. */
export function flattenPredicates<T, P extends readonly TypePredicate<unknown>[]>(targetPredicate: CompositeTypePredicate<T, P>, ...predicates: P): TypePredicate<T> {
  return (input: unknown): input is T => targetPredicate(input, ...predicates);
}