import { catchAndReturn, isThrownObject } from '../../catch-and-return/catch-and-return';
import { isFiniteNumber } from '../is-finite-number/is-finite-number';
import { isNaN } from '../is-nan/is-nan';
import { isNaturalInteger } from '../is-natural-integer/is-natural-integer';

/** It converts the input to a natural integer. It may return `NaN` in case the conversion fails. */
export function toNaturalInteger(input: unknown) {
  // == input is already valid – skip all the computation below
  if (isNaturalInteger(input)) return input;
  // - try to parse the input
  const parseResult = catchAndReturn(() => Math.abs(Math.floor(Number(input))));
  // == parsing has thrown or may be an unacceptable value
  return isThrownObject(parseResult) || !isFiniteNumber(parseResult) || isNaN(parseResult)
    ? NaN
    : parseResult;
}