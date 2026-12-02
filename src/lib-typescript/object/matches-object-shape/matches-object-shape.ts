import type { SomeRecord } from '../is-record/is-record';
import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { isPlainObject } from '../is-plain-object/is-plain-object';
import type { Prettify } from '../../prettify/prettify';
import { type PredicativeGuard } from '../../type-guard/predicative-guards/predicative-guards';
import { isUnionOf } from '../../is-union-of/is-union-of';
import { isString } from '../../string/is-string/is-string';
import { literal } from '../../primitive-value/literal/literal';

/** It represents the most loose shape of an object descriptor. */
type SomeObjectShapeDescriptor = Readonly<Record<PropertyKey, PredicativeGuard<unknown>>>;

/** Mapping between type predicates and the values each function checks. */
export type ObjectShapeFromDescriptor<
  T extends SomeObjectShapeDescriptor,
  O extends keyof T = never
> = Prettify<{
  [K in keyof T as K extends O ? K : never]?: T[K] extends PredicativeGuard<infer U> ? U : never;
} & {
  [K in keyof T as K extends O ? never : K]: T[K] extends PredicativeGuard<infer U> ? U : never;
}>;

/** It represents the options for matching object shapes. */
type MatchingOptions<K> = {
  optionalKeys: Set<K> | null;
  disallowedKeys: Set<PropertyKey> | null;
  allowExcessiveKeys: boolean;
};

const defaultMatchingOptions = {
  optionalKeys: null,
  disallowedKeys: null,
  allowExcessiveKeys: true
};

/** Checks if a value matches a give object shape described in terms of type predicates. */
export function matchesObjectShape<
  T extends SomeObjectShapeDescriptor,
  K extends keyof T = never
>(
  input: unknown,
  objectShapeDescriptor: T,
  {
    optionalKeys = null,
    disallowedKeys = null,
    allowExcessiveKeys = true
  }: Partial<MatchingOptions<K>> = defaultMatchingOptions
): input is ObjectShapeFromDescriptor<T, K> {
  // == input is not an object
  if (!isPlainObject(input)) return false;

  // - get own property keys from shape and from input
  const shapeKeys = Reflect.ownKeys(objectShapeDescriptor);
  const inputKeys = Reflect.ownKeys(input);

  // == shape has less keys and excessive keys aren't allowed
  if ((shapeKeys.length < inputKeys.length) && !allowExcessiveKeys) return false;

  // == shape has more keys and there are no optional keys
  if ((shapeKeys.length > inputKeys.length) && isNullish(optionalKeys)) return false;

  // == shape is hollow
  if (shapeKeys.length === 0 && inputKeys.length === 0) return true;

  // - iterate over the keys of the shape object
  for (const key of shapeKeys) {
    // == key doesn't exist in input
    if (!Object.hasOwn(input, key)) {
      // == key is optional, don't short circuit, continue
      if (optionalKeys?.has(key as K)) continue;
      // == key is required and it doesn't exist in input
      return false;
    }

    // == key exists in input
    // - get the current predicate
    const predicate = objectShapeDescriptor[key];

    // the value is being cast here to make TypeScript happy, but the runtime logic should be correct to produce the correct value
    const mbValue = (input as SomeRecord)?.[key];
    // - check if value from input pass predicate from shape
    if (predicate(mbValue)) continue;

    // - return false when a value doesn't pass the type guard
    return false;
  }

  // - check excessive keys in the input
  if (allowExcessiveKeys && !isNullish(disallowedKeys)) {
    // - iterate over the input keys
    for (const key of inputKeys) {
      if (disallowedKeys.has(key)) return false;
    }
  }

  return true;
}

// New version
type PropertyDescriptor = {
  isRequired: boolean;
} | {
  isRequired: boolean;
  isReadOnly: boolean;
} | {
  isRequired: boolean;
  hasSetter: boolean;
} | {
  isRequired: boolean;
  hasSetter: boolean;
  hasGetter: boolean;
};

type MatchingOptions2<K> = {
  isReadOnly: boolean;
  disallowedKeys: Set<PropertyKey> | null;
  allowExcessiveKeys: boolean;
};

const isOptionalString = (_: unknown) => isUnionOf(_, isString, literal(undefined));

const bar: Readonly<Record<string, string>> = { a: 'A', b: 'B' };

const foo = {
  get a() {
    return 'A';
  },
  set a(b: string) {

  }
};


export function matchesObjectShape2<
  T extends SomeObjectShapeDescriptor,
  K extends keyof T = never
>(
  input: unknown,
  objectShapeDescriptor: T,
  {
    optionalKeys = null,
    disallowedKeys = null,
    allowExcessiveKeys = true
  }: Partial<MatchingOptions<K>> = defaultMatchingOptions
): input is ObjectShapeFromDescriptor<T, K> {
  // == input is not an object
  if (!isPlainObject(input)) return false;

  // - get own property keys from shape and from input
  const shapeKeys = Reflect.ownKeys(objectShapeDescriptor);
  const inputKeys = Reflect.ownKeys(input);

  // == shape has less keys and excessive keys aren't allowed
  if ((shapeKeys.length < inputKeys.length) && !allowExcessiveKeys) return false;

  // == shape has more keys and there are no optional keys
  if ((shapeKeys.length > inputKeys.length) && isNullish(optionalKeys)) return false;

  // == shape is hollow
  if (shapeKeys.length === 0 && inputKeys.length === 0) return true;

  // - iterate over the keys of the shape object
  for (const key of shapeKeys) {
    // == key doesn't exist in input
    if (!Object.hasOwn(input, key)) {
      // == key is optional, don't short circuit, continue
      if (optionalKeys?.has(key as K)) continue;
      // == key is required and it doesn't exist in input
      return false;
    }

    // == key exists in input
    // - get the current predicate
    const predicate = objectShapeDescriptor[key];

    // the value is being cast here to make TypeScript happy, but the runtime logic should be correct to produce the correct value
    const mbValue = (input as SomeRecord)?.[key];
    // - check if value from input pass predicate from shape
    if (predicate(mbValue)) continue;

    // - return false when a value doesn't pass the type guard
    return false;
  }

  // - check excessive keys in the input
  if (allowExcessiveKeys && !isNullish(disallowedKeys)) {
    // - iterate over the input keys
    for (const key of inputKeys) {
      if (disallowedKeys.has(key)) return false;
    }
  }

  return true;
}
