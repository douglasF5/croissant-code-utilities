import type { BaseRecord } from '../../is-record/is-record';

function hasKey<T extends BaseRecord, K extends string>(obj: T, key: K): obj is T & Record<K, T[K]> {
  return key in obj;
}

let foo = { a: 1, b: 2 };

if (hasKey(foo, 'c')) {
  console.log(foo); // TypeScript now knows that foo has a property 'a'
}