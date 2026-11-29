import { isBoolean } from '../boolean/is-boolean/is-boolean';
import { isPlainObject } from '../object/is-plain-object/is-plain-object';
import type { SomeRecord } from '../object/is-record/is-record';
import { matchesObjectShape } from '../object/matches-object-shape/matches-object-shape';

/** It represents a result object, which is a regular object with an `ok` boolean propety that can be used for type discrimination. */
export type Result<Ok extends boolean, Value extends object = {}> = { readonly ok: Ok; } & Value;
export const okProperty = 'ok';

/** It represents the most loose shape of a result object. */
export type SomeResult = Result<boolean, SomeRecord>;

/** Wraps a value in a result object. */
export function wrapInResult<Ok extends boolean, Value>(ok: Ok, input: Value): Result<Ok, { content: Value; }> {
  return {
    [okProperty]: ok,
    content: input
  };
}

/** The most minimum variation of a result object. */
export const plainResult = {
  fulfilled: { ok: true },
  rejected: { ok: false }
} as const;

/** Checks if an object is a valid result object. */
export function isSomeResult(input: unknown): input is SomeResult {
  return isPlainObject(input)
    && Object.hasOwn(input, okProperty)
    && typeof (input as SomeResult)?.[okProperty] === 'boolean';
}

const isSomeResult2 = (_: unknown) => matchesObjectShape(_, { ok: isBoolean }, { allowExcessiveKeys: true });
