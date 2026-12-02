import { createEnumObject, isSomeEnumObject, isEnumObjectMember, type SomeEnumObject, type EnumObject, type EnumObjectMember, isEnumObject } from '../lib-typescript/enum/enum-object/enum-object';
import { createPod as c, Pod } from '../archive/pod/pod-2026-11-24';
import { type PredicativeGuard, type PredicativeGuardFor, type TypePredicateTarget } from '../lib-typescript/type-guard/predicative-guards/predicative-guards';
import { isInteger } from '../lib-typescript/number/is-integer/is-integer';
import { isSomeResult, okProperty, plainResult, wrapInResult, type SomeResult, type Result } from '../lib-typescript/result/result';
import { isNullish } from '../lib-typescript/nullability/is-nullish/is-nullish';
import { isBetween } from '../lib-typescript/number/is-between/is-between';
import { isUnionOf } from '../lib-typescript/is-union-of/is-union-of';
import { isString } from '../lib-typescript/string/is-string/is-string';
import { isSomeArray, isArrayOf, type SomeArray } from '../lib-typescript/array/is-array/is-array';
import { matchesObjectShape } from '../lib-typescript/object/matches-object-shape/matches-object-shape';
import { isFiniteNumber } from '../lib-typescript/number/is-finite-number/is-finite-number';
import { divideWithRemainder } from '../lib-typescript/math/divide-with-reminder/divide-with-reminder';
import { withBrand } from '../lib-typescript/type-guard/with-brand/with-brand';
import { isNaN, type NaNBrandLookup } from '../lib-typescript/number/is-nan/is-nan';
import { getSyncLoopGuard } from '../lib-typescript/looping/get-sync-loop-guard/get-sync-loop-guard';
import { literal } from '../lib-typescript/primitive-value/literal/literal';
import { refined } from '../lib-typescript/type-guard/refined/refined';
import type { SomeRecord } from '../lib-typescript/object/is-record/is-record';
import { isCallable, isSomeCallable, type CallableWithOne, type CallableWithVoid } from '../lib-typescript/function/callable/callable';
import { isSetOf } from '../lib-typescript/set/is-set/is-set';
import { bindTypeGuards } from '../lib-typescript/type-guard/bind-type-guards/bind-type-guards';

// # Typing functions
function validateFn<I extends PredicativeGuard<unknown>[], O>(input: I, output: PredicativeGuard<O>) {
  return (fn: Function, ...parameters: I) => {

  };
}

// # Identity mappers
function asString(input: unknown) {
  if (isString(input)) {
    return plainResult.fulfilled;
  }
  return plainResult.rejected;
}

function asString2(input: unknown) {
  if (isString(input)) {
    return input;
  }
  return wrapInResult(false, 'Not a string');
}

function asString3(input: unknown) {
  if (isString(input)) {
    return wrapInResult(true, input);
  }
  return wrapInResult(false, 'Not a string');
}

// function asArrayOf(input: unknown, ){

// }

const g2h3: unknown = '3';
const g2h3r = asString2(g2h3);
if (isSomeResult(g2h3r)) {
  g2h3r;
} else {
  g2h3r;
}

// # Insert in order – incomplete
/** Inserts a value into an array according to a compare function. It assumes the array is already sorted and mutates it in place returning the index where the new value was added. */
function insertInOrder$<T>(input: T, $array: T[], compareFn: (a: T, b: T) => number) {
  // == array is empty
  if ($array.length === 0) {
    $array.push(input);
    return 0;
  }

  let $flag = 0;

  // == array has only one item
  if ($array.length === 1) {
    $flag = compareFn(input, $array[0]);
    return $flag < 0 ? 0 : 1;
  }

  // == array is not empty
  let $pointer1 = 0;
  let $pointer2 = $array.length - 1;
  let $insertionIndex = divideWithRemainder($array.length, 2)[0];

  // == inserting index is NaN
  if (withBrand<NaNBrandLookup>($insertionIndex, isNaN)) return null;

  // == all pointers are valid
  // - assuming the array is sorted, use a binary search to find the index to insert the value
  const loopGuard = getSyncLoopGuard();
  while ($pointer1 < $pointer2) {
    if (loopGuard.shouldStop()) return;

    // - compare values
    $flag = compareFn(input, $array[$insertionIndex]);

    // == flag is negative
    if ($flag < 0) {
      $pointer2 = $insertionIndex;
    } else {
      // == flag is positive
      $pointer1 = $insertionIndex;
    }

    $insertionIndex = divideWithRemainder($pointer2 + $pointer2, 2)[0];
    // == inserting index is NaN
    if (withBrand<NaNBrandLookup>($insertionIndex, isNaN)) return null;
  }

  // - insert the new element
  $array.splice($insertionIndex, 0, input);

  return $insertionIndex;
}

// # Type mapper
type TypeMapperReturn<T, R extends Result<false, object>> = T | R;
type TypeMapper<T, R extends Result<false, object>> = (input: unknown) => TypeMapperReturn<T, R>;

function createTypeMapper<T, R extends Result<false, object>>(predicate: PredicativeGuard<T>) {
  return (input: unknown) => predicate(input) ? input : plainResult.rejected;
}

const foo = createTypeMapper(isInteger);
const nnn = createTypeMapper(literal('doug'));

const hjh: unknown = 'a';
const rr = foo(hjh);
if (!isSomeResult(rr)) {
  rr;
}

/** Checks if a value is an array and its containing elements conform to a specific type. */
export function mapArrayOf<T>(input: unknown, predicate: PredicativeGuard<T>) {
  if (!isSomeArray(input)) return { ok: false, cause: 'typeMismatch' };
  const failedAt = input.findIndex(element => !predicate(element));
  if (failedAt === -1) {
    return input as Array<T>;
  }
  return {
    ok: false,
    cause: 'compositeTypeMismatch',
    path: [failedAt]
  };
}

// # Type predicates
// Needs to improve support for getters and setters
// Testing
const foo3 = (input: unknown) => matchesObjectShape(input, {
  name: literal('doug'),
  age: refined(isInteger, v => isBetween(v, 18, 75)),
  preferences: _ => isUnionOf(_, bindPredicates(isArrayOf, isString), literal(null)),
  toString: (_: unknown) => isCallable<CallableWithVoid<string>>(_)
});

function property<T>(
  valueTypePredicate: PredicativeGuard<T>,
  propertyDescriptor: {
    isRequired: boolean;
    isGetter: boolean;
    isSetter: boolean;
  }
) {

}

const nbnb = {
  a: 'A',
  get b() {
    return 3;
  },
  set c(f: number) {
    true;
  }
};
console.log(Object.getOwnPropertyDescriptor(nbnb, 'a'));
console.log(Object.getOwnPropertyDescriptor(nbnb, 'b'));
console.log(Object.getOwnPropertyDescriptor(nbnb, 'c'));
console.log(typeof nbnb.b);
console.log(typeof nbnb.c);
console.log(nbnb.c);

const bv = literal('doug');
const baz = (_: unknown) => isUnionOf(_, isInteger, foo3, literal('doug'));
const biz = bindPredicates(isUnionOf, foo3, isInteger, bv);
// const biz2 = bindPredicates(isUnionOf, foo3, isInteger, literal('doug'));

const bar = bindPredicates(isArrayOf, foo3);

// # Random numbers
// It doesn't support negative numbers yet
function getRandomInteger(lowerBoundary: number, upperBoundary: number) {
  const _start = !isFiniteNumber(lowerBoundary) ? 0 : Math.abs(lowerBoundary);
  const _end = !isFiniteNumber(upperBoundary) ? 0 : Math.abs(upperBoundary);
  if (_start === _end) return _start;
  if (_start > _end) return 0;
  const randomRawNumber = Math.random();
  if (randomRawNumber === 0) return _start;
  return Math.floor(randomRawNumber * (upperBoundary + 1 - lowerBoundary));
}

// # Get key or
function getValueOr<O extends SomeRecord, K extends keyof O>(object: O, key: K, defaultValue: NonNullable<O[K]>) {
  return key in object ? object[key] : defaultValue;
}

// It returns the default only if the key is missing
function getOr<O extends object, I extends keyof O>(object: O, index: I, defaultGetter: O[I] | CallableWithOne<O[I], O[I]>) {
  return index in object
    ? object[index]
    : isCallable<CallableWithOne<O[I], O[I]>>(defaultGetter, { arity: 1 })
      ? defaultGetter(object[index])
      : defaultGetter;
}

// It returns the default if the value is nullable
function getNonNullableOr<O extends object, I extends keyof O>(object: O, index: I, defaultGetter: NonNullable<O[I]> | CallableWithOne<NonNullable<O[I]>, NonNullable<O[I]>>) {
  const value = object[index];
  return index in object && !isNullish(value)
    ? value
    : isCallable<CallableWithOne<NonNullable<O[I]>, NonNullable<O[I]>>>(defaultGetter, { arity: 1 })
      ? defaultGetter(value)
      : defaultGetter;
}

// Testing
const jh4: {
  a: number | null;
  b: boolean;
  c?: string;
} = {
  a: 3,
  b: true,
  c: 'me'
};

const jh46: {
  a: number;
  b: boolean;
  c?: string;
} = {
  a: 3,
  b: true
};

const jhkjh = getNonNullableOr(jh4, 'c', 'c');
const jhkjh2 = getOr([1, true], 1, 0);

// # Redonly type predicates
const aaaaa: readonly number[] = [1, 2, 3];

function isReadonlyArray<T extends SomeArray>(input: unknown, typePredicate: PredicativeGuard<T>): input is ReadonlyArray<T> {
  return isSomeArray(input) && (Object.isFrozen(input) || Object.isFrozen(input));
}

type OptValues = 'readonly' | 'optional' | 'required';
type Options<O extends OptValues[]> = O extends ['readonly'] ? 'a' : false;
type G = Options<['readonly', 'optional']>;

// # instance of and direct instance of
function isInstanceOf<C extends SomeConstructable>(input: unknown, constructable: C): input is C {
  return input instanceof constructable;
}

// # default guard for switch statements
type Sts = 'a' | 'b' | 'c' | 'd' | 'e';
const sts = 'a' as Sts;

switch (sts) {
  case 'a': {
    break;
  }
  case 'b': {
    break
  }
  case 'c': {
    break;
  }
  default: {
    sts satisfies never
  }
}

// # Return status
type WrappedReturnStatus = { ok: boolean };
type ReturnStatus = boolean | WrappedReturnStatus;
