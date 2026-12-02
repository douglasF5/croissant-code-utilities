import type { PredicativeGuard } from "../predicative-guards/predicative-guards";

/**
 * This factory returns a type guard that runs additional logic for value requirements.
 * */
export function refined<T>(typeGuard: PredicativeGuard<T>, refinerFn: (input: T) => boolean): PredicativeGuard<T> {
  return (input: unknown): input is T => typeGuard(input) && refinerFn(input);
}
