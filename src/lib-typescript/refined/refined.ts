import type { TypePredicate } from '../type-predicate/type-predicate';

/** It returns a type predicate that runs additional logic for value requirements. */
export function refined<T>(typePredicate: TypePredicate<T>, refiner: (input: T) => boolean): TypePredicate<T> {
  return (input: unknown): input is T => typePredicate(input) && refiner(input);
}