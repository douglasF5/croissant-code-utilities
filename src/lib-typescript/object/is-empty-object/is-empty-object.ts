import { isHollowObject } from '../is-hollow-object/is-hollow-object';

/** Checks if an object is empty: it has no own properties and its prototype is null. */
export function isEmptyObject(input: unknown): input is object {
  return isHollowObject(input) && Object.getPrototypeOf(input) === null;
}