import { createTaggedObject } from '../object/tagged-object/tagged-object';

/** Tagged object used for representing absent values or empty variables where nullish values are allowed. */
export const noneConstant = Object.freeze(createTaggedObject('none'));

/** It represents the none constant. */
export type NoneConstant = typeof noneConstant;