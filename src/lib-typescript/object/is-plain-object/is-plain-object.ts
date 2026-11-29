import type { Branded, BrandLookup } from '../../branded/branded';
import { isObject } from '../is-object/is-object';

/** Brand for the plain object type. */
export type PlainObjectBrand = 'plainObject';

/** Branded alias that represents a plain object. */
export type PlainObject = Branded<object, PlainObjectBrand>;

/** Brand lookup that represents a plain object. */
export type PlainObjectBrandLookUp = BrandLookup<object, PlainObjectBrand>;

/** Checks if a value is a plain object: an object that inherits its properties directly from the Object class. */
export function isPlainObject(input: unknown): input is object {
  return isObject(input) && Object.getPrototypeOf(input) === Object.prototype;
}