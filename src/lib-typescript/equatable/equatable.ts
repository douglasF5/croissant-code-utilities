import { isObject } from '../object/is-object/is-object';

/** Constant used as key for the equal property in equatable objects. */
export const equalProperty = '__equal';

/** It represents objects with a custom equal method. */
export interface Equatable {
  readonly [equalProperty]: (input: unknown) => boolean;
}

/** Checks if an object is an equatable object. */
export function isEquatable(input: unknown): input is Equatable {
  return isObject(input)
    && Object.hasOwn(input, equalProperty)
    && typeof (input as Equatable)[equalProperty] === 'function';
}