import { isNullish } from '../../nullability/is-nullish/is-nullish';

/** It represents a callable object in terms of its arguments and return type. */
export type Callable<Args extends unknown[] = [], Return = void> = (...args: Args) => Return;

/** It represents a callable object with one argument. */
export type CallableWithOne<Arg, Return> = Callable<[Arg], Return>;

/** It represents a callable object with no arguments. */
export type CallableWithVoid<Return> = () => Callable<[], Return>;

/** It represents a callable object with multiple arguments. */
export type CallableWithMany<Args extends unknown[], Return> = Callable<Args, Return>;

/** It represents the most loose shape of a callable object. */
export type SomeCallable = Callable<any[], any>;

/** Describes runtime characteristics of a callable object. */
export type CallableDescriptor = {
  readonly arity?: number;
  readonly name?: string;
};

/** Checks whether a value is a callable object. */
export function isSomeCallable(input: unknown): input is SomeCallable {
  return typeof input === "function";
}

/**
 * Checks whether a value is a callable object matching the provided descriptor.
 */
export function isCallable<F extends Callable<any[], any>>(
  input: unknown,
  descriptor: CallableDescriptor = {}
): input is F {
  if (!isSomeCallable(input)) return false;
  if (!isNullish(descriptor.arity) && input.length !== descriptor.arity) return false;
  if (!isNullish(descriptor.name) && input.name !== descriptor.name) return false;
  return true;
}