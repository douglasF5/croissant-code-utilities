/** Utility function that loops a given number of times calling the callback function passed in. It starts at one. */
export function loop(
  loopMaxCount: number,
  callback: (loopCount: number) => void
) {
  for (let $count = 1; $count <= Math.abs(Math.round(loopMaxCount)); $count++) {
    callback($count);
  }
}
