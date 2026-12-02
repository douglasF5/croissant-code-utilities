import type { PrimitiveValue } from '../../primitive-value/is-primitive/is-primitive';
import { addToSet$ } from '../bulk-update/bulk-update';
import { someInSet } from '../check-set-elements/check-set-elements';

/** Adds elements to a set with a custom identity descriptor. */
export function addWithCustomIdentity$<T, I extends PrimitiveValue>($set: Set<T>, getIdentity: (value: T) => I, ...values: T[]) {
  // Avoid adding new items to the set while iterating over its elements
  const $valuesToBeAdded: T[] = [];
  values.forEach(value => {
    const identity = getIdentity(value);
    if (someInSet($set, element => getIdentity(element) === identity)) return;
    $valuesToBeAdded.push(value);
  });
  addToSet$($set, ...$valuesToBeAdded);
  return $set;
}
