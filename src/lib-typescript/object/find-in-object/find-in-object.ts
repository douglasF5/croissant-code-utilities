import { breakConstant } from '../../break-constant/break-constant';
import type { Callable } from '../../function/callable/callable';
import { forEachOwnProperty } from '../for-each-own-property/for-each-own-property';

/** Returns the key and value for the first entry in the object where predicate is true, and null otherwise. */
export function fingInObject<O extends object>(object: O, predicateFn: Callable<[key: keyof O, value: O[keyof O]], boolean>) {
  let $entry: [key: keyof O, value: O[keyof O]] | null = null;
  forEachOwnProperty(object, key => {
    if (predicateFn(key, object[key])) {
      $entry = [key, object[key]];
      return breakConstant;
    };
  });
  return $entry as [key: keyof O, value: O[keyof O]] | null;
}