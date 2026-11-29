import type { ReturnsOrThrows } from '../../lib-typescript/returns-or-throws/returns-or-throws';

/** Intentionally mark code as incomplete and throw an exception in case it gets run. */
export function FIXME(
  errorMessage?: string,
  shouldCatch = true
): ReturnsOrThrows<void> {
  if (shouldCatch) {
    try {
      throw new Error(errorMessage ?? 'FIXME');
    } catch (e) {
      console.error(e);
    }
    return;
  }

  throw new Error(errorMessage ?? 'FIXME');
}

/** Use this function to intentionally cast a value to `any` when you intend to replace it with the appropriate type later. */
export function UNSOUND<T = any>(value: any): T {
  return value;
}

/** Use this function to intentionally mark a value as temporary when you intend to replace it with the appropriate value later. */
export function STUB<T>(value: T): T {
  return value;
}
