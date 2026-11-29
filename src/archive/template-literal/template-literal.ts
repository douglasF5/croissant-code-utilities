import { isFiniteNumber } from '../../lib-typescript/number/is-finite-number/is-finite-number';
import { isString } from '../../lib-typescript/string/is-string/is-string';
import type { TypePredicate, TypePredicateTarget } from '../../lib-typescript/type-predicate/type-predicate';

type TemplateLiteral<
  P extends readonly (string | TypePredicate<unknown>)[]
> =
  P extends readonly [
    infer Head extends string | TypePredicate<unknown>,
    ...infer Tail extends readonly (string | TypePredicate<unknown>)[]
  ]
  ? Head extends string
  ? `${Head}${TemplateLiteral<Tail>}`
  : `${TypePredicateTarget<Head> & (string | number | bigint)}${TemplateLiteral<Tail>}`
  : "";

type Foo = TemplateLiteral<[TypePredicate<'a-'>, typeof isFiniteNumber]>;

type Bar<T extends readonly TypePredicate<unknown>[]> = {
  [K in keyof T]: T[K] extends TypePredicate<infer U> ? U : never;
};

function templateLiteral2<S extends string, P extends Array<TypePredicate<unknown> | S>>(...tokens: P) {
  return (input: unknown[]): input is P => tokens.every((token, index) => isString(token)
    ? input[index] === token
    : token(input[index])
  );
}

const abc: unknown = null;
const dcf = templateLiteral2('IND-', isFiniteNumber);