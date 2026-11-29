import { isEmptyArray } from '../../array/is-empty-array/is-empty-array';
import { isPlainObject } from '../../object/is-plain-object/is-plain-object';
import type { SomeRecord } from '../../object/is-record/is-record';
import { isString } from '../../string/is-string/is-string';

/**
 * An object used as an enum where each member's key and value are the same
 * string literal.
 */
export type EnumObject<T extends readonly string[]> = {
  [K in T[number]]: K;
};

/** It represents the most loose shape of an enum object. */
export type SomeEnumObject = EnumObject<readonly string[]>;

/**
 * Extracts the members of an enum object (keys and values must be the same).
 */
export type EnumObjectMember<E extends SomeEnumObject> = keyof E;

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

/** Checks if a value is some enum object. */
export function isSomeEnumObject(input: unknown): input is SomeEnumObject {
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
    const mbValue = (input as SomeRecord)?.[key];
    if (typeof mbValue === 'string' && key === mbValue) continue;

    // - return false if at least one value doesn't satisfy the conditions above
    return false;
  }

  return true;
};

/** Checks if a value is a valid enum object member. */
export function isEnumObjectMember<E extends SomeEnumObject>(input: unknown, enumObject: E): input is keyof E {
  // == enum object or input are invalid
  if (!isSomeEnumObject(enumObject) || !isString(input)) return false;

  // == enum object is valid
  return Object.hasOwn(enumObject, input);
}

/** Checks if a value is an enum object with a specific shape. */
export function isEnumObject<const T extends string[]>(input: unknown, values: T): input is EnumObject<T> {
  // It's safe to cast input to BaseEnumObject here because isEnumObjectMember actually double checks it to ensure it is a valid enum object
  return values.every(value => isEnumObjectMember(value, input as SomeEnumObject));
}