import type { PrimitiveValue } from '../../primitive-value/is-primitive/is-primitive';

/** It returns a new set only with items that have a unique identity descriptor. */
export function setWithCustomIdentity<T, I extends PrimitiveValue>(getIdentity: (value: T, index: number) => I, ...values: T[]) {
  const $identitiesSet = new Set<I>();
  return new Set(values.filter((value, index) => {
    const identity = getIdentity(value, index);
    if ($identitiesSet.has(identity)) return false;
    $identitiesSet.add(identity);
    return true;
  }));
}
