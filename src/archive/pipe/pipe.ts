import { isNullish } from '../../lib-typescript/nullability/is-nullish/is-nullish';

type PipeFunction<I, O> = (input: I) => O;
type Pipe<I> = {
  into<O>(fn: PipeFunction<I, O>): Pipe<O>;
  tap(fn: (value: I) => void): Pipe<I>;
  unwrap(fallback?: NonNullable<I>): I;
};

/** 
 * Returns a pipe object that allows you to chain functions and unwrap the value in the end.
 * @deprecated
 *  */
export function pipe<I>(initial: I): Pipe<I> {
  let $current: unknown = initial;
  const api = {
    into<O>(fn: (value: unknown) => O): Pipe<O> {
      $current = fn($current);
      return api as Pipe<O>;
    },
    tap(fn: (value: unknown) => void): Pipe<any> {
      fn($current);
      return api;
    },
    unwrap(fallback?: NonNullable<any>) {
      if (isNullish(fallback)) {
        return $current;
      }

      return $current ?? fallback;
    },
  };
  return api as Pipe<I>;
}

// Testing
const b = pipe('3')
  .into((s) => Number(s))
  .into((n) => n * 3)
  .into((t) => t > 10)
  .unwrap(false);
