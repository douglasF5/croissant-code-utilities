import { breakConstant } from '../../break-constant/break-constant';
import type { PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';
import { forEachOwnProperty } from '../for-each-own-property/for-each-own-property';
import { isHollowObject } from '../is-hollow-object/is-hollow-object';

/** It represents the most loose shape of a record. */
export type SomeRecord = Record<PropertyKey, unknown>;

/** Checks whether a value is some record. */
export function isSomeRecord(input: unknown): input is SomeRecord {
  return !isHollowObject(input);
}

/** Checks if a value conforms to a given Record shape. */
export function isRecordOf<K extends PropertyKey, V>(input: unknown, keyPredicate: PredicativeGuard<K>, valuePredicate: PredicativeGuard<V>): input is Record<K, V> {
  // - check if input is an object
  if (!isSomeRecord(input)) return false;

  // - iterates over own keys and check if keys and values pass type predicates
  let $allPassed = true;
  forEachOwnProperty(input, (key) => {
    // returning early from within the callback is similar to using `continue` in a loop
    if (keyPredicate(key) && valuePredicate((input as SomeRecord)?.[key])) return;
    $allPassed = false;
    // returning a reference to the break constant causes the internal loop of this for each function to short circuit
    return breakConstant;
  });

  return $allPassed;
}
