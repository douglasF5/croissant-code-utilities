/** Returns a number that represents a given percentage (A%) from a refence (B). E.g. 50% of 250 = 125 */
export function percentOf(percent: number, reference?: number) {
  return (percent / 100) * (reference ?? 1);
}