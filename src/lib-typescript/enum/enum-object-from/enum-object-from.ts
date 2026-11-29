import { createEnumObject, type EnumObject } from '../enum-object/enum-object';

/** Creates an enum object from the keys of a reference object. It doesn't keep the enum object in sync with the reference object in case the latter changes during the execution of you program. */
export function enumObjectFrom<T extends object>(referenceObject: T): EnumObject<Extract<keyof T, string>[]> {
  return createEnumObject(Object.keys(referenceObject));
}