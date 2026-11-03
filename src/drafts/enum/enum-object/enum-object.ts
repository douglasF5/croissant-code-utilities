import { isEmptyArray } from '../../array/is-empty-array/is-empty-array';
import type { BaseRecord } from '../../is-record/is-record';
import { isPlainObject } from '../../object/is-plain-object/is-plain-object';

/**
 * An object used as an enum where each member's key and value are the same
 * string literal.
 */
export type EnumObject<T extends readonly string[]> = {
  [K in T[number]]: K;
};

/**
 * Extracts the members of an enum object (keys and values must be the same).
 */
export type EnumObjectMember<E extends EnumObject<readonly string[]>> = keyof E;

/**
 * Creates a plain object to be used as an enum where each member's key and
 * value are the same. The resulting object is frozen to prevent its members from being
 * modified at runtime.
 */
export function createEnumObject<const T extends readonly string[]>(
  values: T,
): EnumObject<T> {
  return Object.freeze(Object.fromEntries(
    values.map((value) => [value, value]),
  )) as EnumObject<T>;
}

/** It represents an enum object with mostly unknown shape. */
type BaseEnumObject = EnumObject<string[]>;

export function isEnumObject(input: unknown): input is BaseEnumObject {
  // == inpt isn't an object
  if (!isPlainObject(input)) return false;

  // - get string keys from own properties only
  const stringKeysFromEnumerableProps = Object.keys(input);

  // - check if it has at least one own property
  // == there are no string keys for own properties
  if (isEmptyArray(stringKeysFromEnumerableProps)) return false;

  // - check if every key for all own properties is a string and identical to the property value
  for (const key of stringKeysFromEnumerableProps) {
    // - continue if key and value are both strings
    // the value is being cast here to make TypeScript happy, but the runtime logic should be correct to produce the correct value
    const mbValue = (input as BaseRecord)?.[key];
    if (typeof mbValue === 'string' && key === mbValue) continue;

    // - return false if at least one value doesn't satisfy the conditions above
    return false;
  }

  return true;
};