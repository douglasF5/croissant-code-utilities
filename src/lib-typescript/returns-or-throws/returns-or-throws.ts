import type { Branded } from '../branded/branded';

/** Semantic branded alias for the `never` type.*/
export type Throws = Branded<'throws', never>;

/** Annotation for the return type of functions that may throw. */;
export type ReturnsOrThrows<V, T = Throws> = V | T;
