import { isPlainObject } from '../object/is-plain-object/is-plain-object';
import type { TypePredicate } from '../type-predicate/type-predicate';

type BaseObjectShapeDescriptor = Readonly<Record<string, TypePredicate<unknown>>>;

/** Mapping between type predicates and the values each function checks. */
export type ObjectShapeFromDescriptor<T extends BaseObjectShapeDescriptor> = {
  [K in keyof T]: T[K] extends TypePredicate<infer U> ? U : never;
} & {};

/** Checks if a value matches a give object shape described in terms of type predicates. */
export function matchesObjectShape<T extends BaseObjectShapeDescriptor>(input: unknown, objectShapeDescriptor: T): input is ObjectShapeFromDescriptor<T> {
  // == input is not an object
  if (!isPlainObject(input)) return false;

  // - get own property keys from shape
  const shapeKeys = Object.keys(objectShapeDescriptor);
  // == there are no keys, return
  if (shapeKeys.length === 0) return false;

  // - iterate over the keys of the shape object
  for (const key of shapeKeys) {
    // == key doesn't exist in input, return false
    if (!Object.hasOwn(input, key)) return false;

    // - get the current predicate
    const predicate = objectShapeDescriptor[key];

    // the value is being cast here to make TypeScript happy, but the runtime logic should be correct to produce the correct value
    const mbInputValue = (input as Record<string, unknown>)?.[key];
    // - check if value from input pass predicate from shape
    if (predicate(mbInputValue)) continue;

    // - return false when a value doesn't pass the type guard
    return false;
  }

  return true;
}