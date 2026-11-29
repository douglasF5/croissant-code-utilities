/**
 * Maps a type to a tuple containing zero elements if the type is void,
 * one if it is anything other than an array, or multiple elements if it is an array.
 */
export type TupleFrom<T> =
  [T] extends [void] ? [] :
  T extends any[] ? [...T] :
  [T];