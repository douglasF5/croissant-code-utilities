/** Maps an index to its opposite in the indexed collection. E.g. the first maps to the last and so on. It assumes the collection is zero-indexed. */
export function mirrorIndex(length: number, index: number) {
  return (length - 1) - index;
}