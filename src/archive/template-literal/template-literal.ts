import { isFiniteNumber } from '../../lib-typescript/number/is-finite-number/is-finite-number';
import { isString } from '../../lib-typescript/string/is-string/is-string';
import type { PredicativeGuard, TypePredicateTarget } from '../../lib-typescript/type-guard/predicative-guards/predicative-guards';

type TemplateLiteral<
  P extends readonly (string | PredicativeGuard<unknown>)[]
> =
  P extends readonly [
    infer Head extends string | PredicativeGuard<unknown>,
    ...infer Tail extends readonly (string | PredicativeGuard<unknown>)[]
  ]
  ? Head extends string
  ? `${Head}${TemplateLiteral<Tail>}`
  : `${TypePredicateTarget<Head> & (string | number | bigint)}${TemplateLiteral<Tail>}`
  : "";

type Foo = TemplateLiteral<[PredicativeGuard<'a-'>, typeof isFiniteNumber]>;

type Bar<T extends readonly PredicativeGuard<unknown>[]> = {
  [K in keyof T]: T[K] extends PredicativeGuard<infer U> ? U : never;
};

function templateLiteral2<S extends string, P extends Array<PredicativeGuard<unknown> | S>>(...tokens: P) {
  return (input: unknown[]): input is P => tokens.every((token, index) => isString(token)
    ? input[index] === token
    : token(input[index])
  );
}

const abc: unknown = null;
const dcf = templateLiteral2('IND-', isFiniteNumber);
