import { isSomeTaggedObject, wrapInTaggedObject, type TaggedObject } from '../object/tagged-object/tagged-object';

export const thrownTag = 'thrown';

/** It catches thrown data and returns it with special semantics. */
export function catchAndReturn<ReturnType>(callbackMayThrow: () => ReturnType) {
  try {
    // - return the expected data unwrapped (no need for a result wrapper here)
    return callbackMayThrow();
  } catch (thrownData) {
    // - forward thrown objects or return the thrown data wrapped
    return isThrownObject(thrownData) ? thrownData : wrapInTaggedObject(thrownTag, thrownData);
  }
}

/** Checks if an object is a thrown object. */
export function isThrownObject(input: unknown): input is TaggedObject<typeof thrownTag, { content: unknown; }> {
  return isSomeTaggedObject(input) && input.__tag === thrownTag;
}