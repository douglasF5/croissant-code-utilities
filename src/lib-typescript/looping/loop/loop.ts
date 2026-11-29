import { breakConstant, type BreakConstant } from '../../break-constant/break-constant';

/** Loops a given number of times calling the callback function passed in. Loop count starts at one. */
export function loop(
  maxCount: number,
  callback: (loopCount: number) => void | BreakConstant
) {
  if (!(Number.isInteger(maxCount) && maxCount >= 1)) return;
  for (let $count = 1; $count <= maxCount; $count++) {
    if (callback($count) === breakConstant) break;
  }
}
