import { isNullish } from '../../nullability/is-nullish/is-nullish';
import type { CallableWithOne } from '../callable/callable';

/** It takes a list of functions and calls them in order passing the result of a previous function as input to the next one. It accepts a limited number of functions. Check out the implementation to learn more. */
export function pipe<A, Return>(
  input: A,
  fn1: CallableWithOne<A, Return>
): Return;

export function pipe<A, B, Return>(
  input: A,
  fn1: CallableWithOne<A, B>,
  fn2: CallableWithOne<B, Return>
): Return;

export function pipe<A, B, C, Return>(
  input: A,
  fn1: CallableWithOne<A, B>,
  fn2: CallableWithOne<B, C>,
  fn3: CallableWithOne<C, Return>
): Return;

export function pipe<A, B, C, D, Return>(
  input: A,
  fn1: CallableWithOne<A, B>,
  fn2: CallableWithOne<B, C>,
  fn3: CallableWithOne<C, D>,
  fn4: CallableWithOne<D, Return>
): Return;

export function pipe<A, B, C, D, E, Return>(
  input: A,
  fn1: CallableWithOne<A, B>,
  fn2: CallableWithOne<B, C>,
  fn3: CallableWithOne<C, D>,
  fn4: CallableWithOne<D, E>,
  fn5: CallableWithOne<E, Return>
): Return;

export function pipe<A, B, C, D, E, Return>(
  input: A,
  fn1: CallableWithOne<A, B>,
  fn2?: CallableWithOne<B, C>,
  fn3?: CallableWithOne<C, D>,
  fn4?: CallableWithOne<D, E>,
  fn5?: CallableWithOne<E, Return>
) {
  let $result: any = fn1(input);
  if (!isNullish(fn2)) {
    $result = fn2($result);
  }
  if (!isNullish(fn3)) {
    $result = fn3($result);
  }
  if (!isNullish(fn4)) {
    $result = fn4($result);
  }
  if (!isNullish(fn5)) {
    $result = fn5($result);
  }
  return $result as Return;
}