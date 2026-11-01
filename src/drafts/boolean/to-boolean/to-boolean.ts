import { isEmptyArray } from '../../array/is-empty-array/is-empty-array';
import { isEmptyObject } from '../../object/is-empty-object/is-empty-object';
import { isEmptyString } from '../../string/is-empty-string/is-empty-string';

type ToBooleanOptions = {
  emtpyStringAsTruthy: boolean;
  zeroAsTruthy: boolean;
  emtpyArrayAsFalsy: boolean;
  emtpyObjectAsFalsy: boolean;
};

/** Convert a value into a boolean value with additional options. */
export function toBoolean(value: unknown, options?: Partial<ToBooleanOptions>) {
  const resolvedOptions: ToBooleanOptions = {
    emtpyStringAsTruthy: options?.emtpyStringAsTruthy ?? false,
    zeroAsTruthy: options?.zeroAsTruthy ?? false,
    emtpyArrayAsFalsy: options?.emtpyArrayAsFalsy ?? false,
    emtpyObjectAsFalsy: options?.emtpyObjectAsFalsy ?? false,
  };

  if (isEmptyString(value) && resolvedOptions.emtpyStringAsTruthy) return true;
  if (value === 0 && resolvedOptions.zeroAsTruthy) return true;
  if (isEmptyObject(value) && resolvedOptions.emtpyObjectAsFalsy) return false;
  if (isEmptyArray(value) && resolvedOptions.emtpyArrayAsFalsy) return false;

  return Boolean(value);
}

// type BooleanMappings = {
//   emtpyStringTo: boolean;
//   zeroTo: boolean;
//   emtpyArrayTo: boolean;
//   emtpyObjectAsTo: boolean;
// };

// /** Maps values to boolean values with additional options. */
// export function toBoolean2(value: unknown, booleanMappings: BooleanMappings = {
//   emtpyStringTo: false,
//   zeroTo: false,
//   emtpyArrayTo: false,
//   emtpyObjectAsTo: false
// }) {
//   const resolvedOptions: ToBooleanOptions = {
//     emtpyStringAsTruthy: booleanMappings?.emtpyStringAsTruthy ?? false,
//     zeroAsTruthy: booleanMappings?.zeroAsTruthy ?? false,
//     emtpyArrayAsFalsy: booleanMappings?.emtpyArrayAsFalsy ?? false,
//     emtpyObjectAsFalsy: booleanMappings?.emtpyObjectAsFalsy ?? false,
//   };

//   if (isEmptyString(value) && resolvedOptions.emtpyStringAsTruthy) return true;
//   if (value === 0 && resolvedOptions.zeroAsTruthy) return true;
//   if (isEmptyObject(value) && resolvedOptions.emtpyObjectAsFalsy) return false;
//   if (isEmptyArray(value) && resolvedOptions.emtpyArrayAsFalsy) return false;

//   return Boolean(value);
// }

// function fromBooleanTo<TargetValueForTrue, TargetValueForFalse>(
//   value: boolean,
//   targetValues: { true: TargetValueForTrue; false: TargetValueForFalse; }
// ) {
//   return value ? targetValues.true : targetValues.false;
// }

// function fromBooleanToNumber(value: boolean) {
//   return fromBooleanTo(value, { true: 0, false: 1 } as const);
// }

// function fromBooleanToString(value: boolean) {
//   return fromBooleanTo(value, { true: 'true', false: 'false' } as const);
// }
