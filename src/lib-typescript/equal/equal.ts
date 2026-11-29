import { equalProperty, isEquatable } from '../equatable/equatable';

export function equal(a: unknown, b: unknown) {
  // == a and b are both objects and implement the custom equal method
  if (isEquatable(a) && isEquatable(b)) {
    return a[equalProperty](b);
  }
  // == a and b are both any other type, fallback to Object.is
  return Object.is(a, b);
}