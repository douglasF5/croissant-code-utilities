import { isUnionOf } from '../is-union-of/is-union-of';
import { isNaturalInteger } from '../number/is-natural-integer/is-natural-integer';
import { isString } from '../string/is-string/is-string';
import { isSymbol } from '../symbol/is-symbol/is-symbol';

/** It checks if a value is a valid property key. This uses the TypeScript definition, which includes the number type in the union. */
export function isPropertyKey(input: unknown): input is PropertyKey {
  return isUnionOf(input, isString, isSymbol, isNaturalInteger);
}
