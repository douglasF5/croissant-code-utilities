
/** It limits a number to a range. If the it's within range, it returns the number itself, otherwise, it returns one of the range's boundaries instead. */
export function clamp(input: number, lowerBoundary: number, upperBoundary: number) {
  // - boundaries may be in incorrect order – normalize them
  const lowEnd = lowerBoundary > upperBoundary ? upperBoundary : lowerBoundary;
  const highEnd = upperBoundary < lowerBoundary ? lowerBoundary : upperBoundary;

  // == boundaries are the same
  if (lowEnd === highEnd) return lowEnd;

  return Math.max(lowEnd, Math.min(highEnd, input));
}