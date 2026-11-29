/** Represents a constructable object. */
export type Constructable<I extends any[], O> = new (...args: I) => O;

/** It represents the most loose shape of a constructable object. */
export type SomeConstructable = Constructable<any[], any>;

/** Checks whether a value is constructable. */
export function isConstructable(input: unknown): input is SomeConstructable {
  if (typeof input !== "function") return false;
  try {
    Reflect.construct(Object, [], input);
    return true;
  } catch {
    return false;
  }
}