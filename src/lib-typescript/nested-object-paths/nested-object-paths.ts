/** Extract the types of keys in nested objects as dot-separated strings. */
export type NestedPath<T> = {
  [K in keyof T & string]: T[K] extends Record<string, any>
  ? K | `${K}.${NestedPath<T[K]>}`
  : K;
}[keyof T & string];

// Examples
const taxonomy = {
  number: {
    integer: {
      nonZero: true,
    },
    float: {
      nonNegative: true,
    },
  },
  string: {
    email: true,
    hash32b: true,
  },
};

export type TaxonomyPaths = NestedPath<typeof taxonomy>;
