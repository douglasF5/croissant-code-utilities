/** Represent strings with snake_case. */
export type SnakeCase<S extends string> = S extends `${infer Head}${infer Tail}`
  ? Tail extends Uncapitalize<Tail>
  ? `${Lowercase<Head>}${SnakeCase<Tail>}`
  : `${Lowercase<Head>}_${SnakeCase<Uncapitalize<Tail>>}`
  : S;
