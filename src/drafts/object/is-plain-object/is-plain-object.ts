import type { Branded, OptionalBrand } from '../../branded/branded';
import { isObject } from '../is-object/is-object';

/** Branded alias that represents a plain object. */
export type PlainObject = Branded<object, 'plainObject'>;

/** Checks if a value is a plain object: an object that inherits its properties directly from the Object class. */
export function isPlainObject<B extends 'plainObject' | void = void>(input: unknown): input is OptionalBrand<object, B> {
  return isObject(input) && Object.getPrototypeOf(input) === Object.prototype;
}