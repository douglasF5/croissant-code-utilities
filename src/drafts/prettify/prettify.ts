// From: https://www.youtube.com/watch?v=lraHlXpuhKs
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};
