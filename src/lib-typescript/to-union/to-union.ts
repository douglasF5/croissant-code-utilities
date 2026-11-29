// From: https://www.youtube.com/shorts/_Wb8VF-M4go

// UTILITY TYPES
/** Converts an object to a union of objects */
export type ToUnion<T extends Record<string, object>> = {
  [K in keyof T]: { type: K; } & T[K];
}[keyof T];

// PATTERNS
/** Converts an array of objects into a union of objects. */
type MyObjectsArray = [
  {
    key1: string;
    key2: number;
  },
  {
    key1: string;
    key2: number;
  }
];
type MyObject = MyObjectsArray[number];
