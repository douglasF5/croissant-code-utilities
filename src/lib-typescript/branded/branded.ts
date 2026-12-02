// Define a unique symbol that will never exist at runtime to be used as a brand property
declare const brandSymbol: unique symbol;

/**
 * Creates a new branded type. It only applies at the type level.
 * @property {unique symbol} brandSymbol Symbol for the brand.
 * */
export type Branded<T, B extends string> = T & { readonly [brandSymbol]: B; };

/**
 * Creates a branded type, but it also retains the raw type in case unbranding is needed.
 * @property {Branded<T, B>} brand The branded type.
 * @property {T} raw The raw type without brand.
 * */
export type BrandLookup<T, B extends string> = {
  readonly brand: Branded<T, B>;
  readonly raw: T;
};
