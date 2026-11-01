import { isObject } from '../object/is-object/is-object';

/** Constant used as key for the clone property in clonable objects. */
export const cloneProperty = '__clone';

/** It represents objects with a custom clone method. */
export interface Clonable {
  readonly [cloneProperty]: (input: unknown) => this;
}

/** Checks if an object is a clonable object. */
export function isClonable(input: unknown): input is Clonable {
  return isObject(input)
    && Object.hasOwn(input, cloneProperty)
    && typeof (input as Clonable)[cloneProperty] === 'function';
}