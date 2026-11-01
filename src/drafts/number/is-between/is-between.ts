/** Check if a number is between two other numbers. */
export function isBetween(
  value: number,
  lowerBoundary: number,
  upperBoundary: number
) {
  return value >= lowerBoundary && value <= upperBoundary;
}