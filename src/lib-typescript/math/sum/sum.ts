/** Sum all numbers passed in. */
export function sum(...numbers: number[]) {
  return numbers.reduce((partial, current) => partial + current, 0);
}
