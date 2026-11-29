import type { SomeCallable } from '../callable/callable';

/** It calls a sequence of functions passing in list of arguments.  */
export function invokeAll<Fn extends SomeCallable>(
  functionsList: Iterable<Fn>,
  ...args: Parameters<Fn>
) {
  for (const fn of functionsList) {
    fn(...args);
  }
}