/** Returns the percentage that a number (B) represents in relation to a reference (A). E.g. if 250 is 100%, then 125 is 50% */
export function percentageFrom(a: number, b: number) {
  return (b * 100) / a;
}