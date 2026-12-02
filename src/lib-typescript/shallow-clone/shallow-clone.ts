import type { SomeArray } from '../array/is-array/is-array';
import { isPrimitiveValue, type PrimitiveValue } from '../primitive-value/is-primitive/is-primitive';
import type { SomeMap } from '../map/is-map/is-map';
import { isPlainObject, type PlainObject, type PlainObjectBrand, type PlainObjectBrandLookUp } from '../object/is-plain-object/is-plain-object';
import type { SomeSet } from '../set/is-set/is-set';
import { withBrand } from '../type-guard/with-brand/with-brand';

export type Cloned = PrimitiveValue
  | PlainObject
  | SomeArray
  | SomeMap
  | SomeSet
  | Date
  | RegExp
  | ArrayBuffer
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array
  | BigInt64Array
  | BigUint64Array;

export function shallowClone<T>(input: T): Cloned {
  // == primitive
  if (isPrimitiveValue(input)) return input;

  // == plain object
  if (withBrand<PlainObjectBrandLookUp>(input, isPlainObject)) return { ...input };

  // In general, make sure to check if objects are direct instances of built-in classes to avoid mistakenly cloning the value using a super class
  // == date
  if (input instanceof Date && Object.getPrototypeOf(input) === Date.prototype) {
    return new Date(input.getTime());
  }
  // == map
  if (input instanceof Map && Object.getPrototypeOf(input) === Map.prototype) {
    return new Map(input);
  }
  // == set
  if (input instanceof Set && Object.getPrototypeOf(input) === Set.prototype) {
    return new Set(input);
  }
  // == regex
  if (input instanceof RegExp && Object.getPrototypeOf(input) === RegExp.prototype) {
    const clone = new RegExp(input);
    // manually set the last index property as it is intentionally left by the class constructor when cloning objects; last index is execution state and not part of the definition of the regex (expression and flags)
    clone.lastIndex = input.lastIndex;
    return clone;
  }
  // == array, array buffer, typed arrays
  if (
    (input instanceof Array && Object.getPrototypeOf(input) === Array.prototype)
    || (input instanceof ArrayBuffer && Object.getPrototypeOf(input) === ArrayBuffer.prototype)
    || (input instanceof Int8Array && Object.getPrototypeOf(input) === Int8Array.prototype)
    || (input instanceof Uint8Array && Object.getPrototypeOf(input) === Uint8Array.prototype)
    || (input instanceof Uint8ClampedArray && Object.getPrototypeOf(input) === Uint8ClampedArray.prototype)
    || (input instanceof Int16Array && Object.getPrototypeOf(input) === Int16Array.prototype)
    || (input instanceof Uint16Array && Object.getPrototypeOf(input) === Uint16Array.prototype)
    || (input instanceof Int32Array && Object.getPrototypeOf(input) === Int32Array.prototype)
    || (input instanceof Uint32Array && Object.getPrototypeOf(input) === Uint32Array.prototype)
    || (input instanceof Float32Array && Object.getPrototypeOf(input) === Float32Array.prototype)
    || (input instanceof Float64Array && Object.getPrototypeOf(input) === Float64Array.prototype)
    || (input instanceof BigInt64Array && Object.getPrototypeOf(input) === BigInt64Array.prototype)
    || (input instanceof BigUint64Array && Object.getPrototypeOf(input) === BigUint64Array.prototype)
  ) {
    return input.slice();
  }

  // == unsupported types
  return null;
}
