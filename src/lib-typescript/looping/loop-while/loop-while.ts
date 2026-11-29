import { breakConstant, type BreakConstant } from '../../break-constant/break-constant';

/** Loops calling the callback function passed in. It only stops when the loop count reach the max limit or when the callback function returns the break constant. Count starts at one. */
export function loopWhile(callback: (loopCount: number) => void | BreakConstant, maxCount = 250) {
  if (!(Number.isInteger(maxCount) && maxCount >= 1)) return;
  let $count = 1;
  while ($count <= maxCount) {
    if (callback($count) === breakConstant) break;
  }
}