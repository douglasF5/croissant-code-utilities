/** It takes a function and immediately calls it with arguments taken separately. */
export function applyFunction<Fn extends (...args: any[]) => any>(
  fn: Fn,
  ...args: Parameters<Fn>
): ReturnType<Fn> {
  return fn(...args);
}