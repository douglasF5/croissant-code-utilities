import { createEnumObject, type EnumObjectMember } from '../enum/enum-object/enum-object';
import { createPod as c, Pod } from '../pod/pod';
import { flattenPredicates, type CompositeTypePredicate, type TypePredicate } from '../type-predicate/type-predicate';
import { isInteger } from '../number/is-integer/is-integer';
import { okProperty, wrapInResult, type Result } from '../result/result';
import { isNullish } from '../nullability/is-nullish/is-nullish';
import { isBetween } from '../number/is-between/is-between';
import { isUnionOf } from '../is-union-of/is-union-of';
import { isString } from '../string/is-string/is-string';
import { isSymbol } from '../symbol/is-symbol/is-symbol';
import { isPositiveNumber } from '../number/is-positive-number/is-positive-number';
import { isArray, isArrayOf } from '../array/is-array/is-array';
import { isTupleOf } from '../is-tuple-of/is-tuple-of';
import { isTaggedObject } from '../object/tagged-object/tagged-object';
import { isMapOf } from '../map/is-map/is-map';
import { brandPredicate } from '../with-brand/with-brand';
import type { Branded } from '../branded/branded';

// Transactional state
const transactionStatus = createEnumObject(['closed', 'open']);
type TransactionStatus = EnumObjectMember<typeof transactionStatus>;

function updateTransactionState(
  transactionStatusPod: Pod<TransactionStatus>,
  state: TransactionStatus,
  callback: () => void
) {
  callback();
  transactionStatusPod.set(state);
}

function defineTransactionManager(
  onOpen: () => void,
  onCommit: () => void,
  onReject: () => void
) {
  const transactionStatusPod = c<TransactionStatus>(transactionStatus.closed);
  return {
    transactionStatusPod,
    open: () => updateTransactionState(transactionStatusPod, transactionStatus.open, onOpen),
    commit: () => updateTransactionState(transactionStatusPod, transactionStatus.closed, onCommit),
    reject: () => updateTransactionState(transactionStatusPod, transactionStatus.closed, onReject)
  };
}

// Testing
// const $store = {
//   state: null as number | null,
//   buffer: c<number | null>(null)
// };

// const transactionManager = defineTransactionManager(
//   () => ($store.buffer.value = $store.state)
// );

// Spec
function exitSpecWith<T>(cause: 'typeMismatch' | 'failedRefiner', content?: T) {
  return { [okProperty]: false, cause, content: content ?? null } as const;
}

type RefinerResult = Result<true> | Result<false, ReturnType<typeof exitSpecWith>>;

function defineSpec<T>(typePredicate: TypePredicate<T>, refiner?: (input: T) => RefinerResult | boolean) {
  return (input: unknown) => {
    // == passed type check
    if (typePredicate(input)) {
      // == there's no refiner function
      if (isNullish(refiner)) return wrapInResult(true, input);
      // == run refiner function
      // - refine value
      const refinerResult = refiner(input);

      // == it's boolean, wrap it in a result object
      if (typeof refinerResult === 'boolean') {
        return refinerResult ? wrapInResult(true, input) : exitSpecWith('failedRefiner');
      }

      // == it's a result object
      // == ok is true
      if (refinerResult.ok) return wrapInResult(true, input);
      // ok is false, forward it
      return refinerResult;
    }
    // == faild type check
    return exitSpecWith('typeMismatch');
  };
}

const myNumber = defineSpec(isInteger, (value) => isBetween(value, 0, 9));
const propertyKeySpec = defineSpec(
  flattenPredicates(isUnionOf, isString, isInteger, isSymbol),
  value => isPositiveNumber(value)
);

console.log(myNumber(4));
console.log(propertyKeySpec(11));

// to resolve a object shape, it may be necessary to recurse; so, maybe it's a good idea to implement a breadth-first inspection algorithm to resolve each level first before goin deeper into the object shape. This way, we can ensure that all properties at the current level are validated before moving on to nested structures.
type ObjectShapeDescriptor = {
  __tag: 'objectShape',
  shape: Record<PropertyKey, TypePredicate<unknown> | SpecDescriptor>,
};

type RefinerDescriptor = {
  __tag: 'refiner',
  predicate: TypePredicate<unknown>,
  refiner: (input: unknown) => RefinerResult | boolean;
};

type OptionalDescriptor = {
  __tag: 'optional',
  predicate: TypePredicate<unknown>,
};

type SpecDescriptor = ObjectShapeDescriptor | RefinerDescriptor | OptionalDescriptor;

// Array<Array<string>>
/** It represents a type predicate function that takes in one or more type predicates as parameters. */
type CompositeTypePredicate2<T, P extends readonly TypePredicate<unknown>[]> = (input: unknown, ...predicates: P) => input is T;

export function flatPredicates2<
  T,
  P extends readonly TypePredicate<unknown>[]
>(
  targetPredicate: CompositeTypePredicate2<T, P>,
  ...predicates: P) {
  return (input: unknown): input is T => targetPredicate(input, ...predicates);
}

export function flatPredicates2_1<
  T,
  P extends readonly TypePredicate<unknown>[]
>(
  targetPredicate: CompositeTypePredicate2<T, P>,
  ...predicates: P) {
  const fn = (input: unknown): input is T => targetPredicate(input, ...predicates);
  return fn;
}

const foo = isArrayOf('s', flattenPredicates(isArrayOf, isString));
const foo2 = arrayOf(isString).predicate;

const baz = flattenPredicates(isArrayOf, isString);
const bar = flattenPredicates(isArrayOf, baz);
const biz = flatPredicates2(isArrayOf, flatPredicates2(isArrayOf, isString));
const mapp = flatPredicates2_1(isMapOf, isString, flatPredicates2_1(isArrayOf, isString));
const mapstr = flatPredicates2(isMapOf, isString, isString);

const bar2 = arrayOf(arrayOf(isString));

type ArrayOfDescriptor<T> = Readonly<{
  __tag: 'arrayOf';
  predicate: TypePredicate<T>;
}>;

function arrayOf<T>(input: TypePredicate<T> | ArrayOfDescriptor<T>) {
  return {
    __tag: 'arrayOf',
    predicate: flattenPredicates(
      isArrayOf,
      isTaggedObject(input) ? input.predicate : input
    )
  } as const;
};

type Descriptor<T> = Readonly<{
  __tag: 'descriptor';
  predicate: TypePredicate<T>;
}>;

function describe<T>(input: TypePredicate<T> | Descriptor<T>) {
  return {
    __tag: 'descriptor',
    predicate: isTaggedObject(input) ? input.predicate : input
  } as const;
};

const a = describe(flattenPredicates(
  isTupleOf,
  isString,
  describe(flattenPredicates(isArrayOf, isPositiveNumber)).predicate
));

type PredicateTags = 'string' | 'positiveNumber';

type TupleOfDescriptor<T extends PredicateTags[]> = Readonly<{
  __tag: 'tuple';
  predicateTags: T;
}>;

type DescriptorGeneric = Readonly<{
  __tag: PredicateTags;
}>;

function tuple<T extends DescriptorGeneric>(...input: T[]): TupleOfDescriptor<Array<T['__tag']>> {
  return {
    __tag: 'tuple',
    predicateTags: input.map(d => d.__tag)
  } as const;
};

const ab = tuple({ __tag: 'string' }, { __tag: 'positiveNumber' });

function is<T extends TupleOfDescriptor<Array<DescriptorGeneric['__tag']>>>(input: unknown, desc: T) {
  if (desc.__tag === 'tuple') {
    const p = [isString, isPositiveNumber] as const;
    if (isTupleOf(input, ...p)) {
      return input;
    }
  }
}

export type CompTypePredicate<T, P extends TypePredicate<unknown>> = (input: unknown, predicate: P) => input is T;

export function applyPredicate<
  T,
  P extends TypePredicate<unknown>
>(
  targetPredicate: CompTypePredicate<T, P>,
  predicate: P) {
  const fn = (input: unknown): input is T => targetPredicate(input, predicate);
  return fn;
}

export function applyPredicate2<
  T,
  P extends TypePredicate<unknown>
>(
  input: unknown,
  targetPredicate: CompTypePredicate<T, P>,
  predicate: P) {
  return targetPredicate(input, predicate);
}

export function flatPredicates2_3<
  T,
  P extends readonly TypePredicate<unknown>[]
>(
  targetPredicate: CompositeTypePredicate2<T, P>,
  fn: (predicates: P) => P
) {
  return (input: unknown): input is T => targetPredicate(input, ...fn());
}

const tyu: unknown = null;
if (isTupleOf(tyu, isString, isPositiveNumber, flatPredicates2(isArrayOf, isString))) {
  tyu;
}

if (isArrayOf(tyu, flatPredicates2(isArrayOf, isString))) {
  tyu;
}

function compp<T, R>(flattened: TypePredicate<T>) {
  return (input: unknown): input is R => flattened(input);
}

const gol = flatPredicates2(
  isArrayOf,
  compp(flatPredicates2(isArrayOf, isString))
);

if (isArrayOf(
  tyu,
  flatPredicates2(
    isUnionOf,
    isString,
    isPositiveNumber,
    (input: unknown) => flatPredicates2(isArrayOf, isString)(input)
  )
)) {
  tyu;
}

const myData = (input: unknown) => isArrayOf(
  input,
  _ => isUnionOf(_,
    isString,
    isPositiveNumber,
    _ => isArrayOf(_, isString),
    _ => isTupleOf(_, isString)
  )
);

const myData2 = (input: unknown) => isArrayOf(input,
  _ => isUnionOf(_,
    brandPredicate<string, 'email'>(isString),
    isPositiveNumber,
    flattenPredicates(isArrayOf, isString),
    flattenPredicates(isTupleOf, isString)
  )
);

/** Applies a type predicate to a value and brands the validated type. */
export function withBrand<T, B extends string>(input: unknown, predicate: TypePredicate<T>): input is Branded<T, B> {
  return predicate(input);
}

const a5 = brandPredicate<string, 'email'>(isString);

const hhh = flatPredicates2(isArrayOf, brandPredicate<string, 'email'>(isString));

const hhhrr = (_: unknown) => isArrayOf(_, flatPredicates2(isArrayOf, isString));

if (isArrayOf(tyu, flatPredicates2(isArrayOf, isString))) {
  tyu;
}
if (isUnionOf(tyu, flatPredicates2(isArrayOf, isString), isPositiveNumber)) {
  tyu;
}

if (withBrand<string, 'email'>(tyu, isString)) {
  tyu;
}

const isMyData = (input: unknown) => isArrayOf(
  input,
  flatPredicates2(isArrayOf, isString)
);

if (isMyData(tyu)) {
  tyu;
}

if (applyPredicate2(tyu, isArrayOf, isString)) {
  tyu;
}

const thj = applyPredicate(isArrayOf, applyPredicate(isArrayOf, isString));

const arr = {
  __tag: 'array',
  content: { __tag: 'array', content: { __tag: 'string' } }
};

type Idier<T> = (input: unknown) => T | null;
type CompositeIdier<T, I extends Idier<unknown>[]> = (input: unknown, ...ids: I) => T | null;

function arrayOfId0<T>(input: unknown, fn: Idier<T>) {
  return isArray(input) && input.every(value => value === fn(value))
    ? (input as Array<T>)
    : null;
}

function arrayOfId<T>(fn: Idier<T>) {
  return (input: unknown) => {
    return arrayOfId0(input, fn);
  };
}

function stringId(input: unknown) {
  return typeof input === 'string'
    ? input
    : null;
}

function comp<T, I extends Idier<unknown>[]>(target: CompositeIdier<T, I>, ...ids: I) {
  const fn = (input: unknown) => (target(input, ...ids));
  return fn as ReturnType<typeof target>;
}

const abc = arrayOfId(stringId);
const bcd = comp(arrayOfId0, comp(arrayOfId0, stringId));