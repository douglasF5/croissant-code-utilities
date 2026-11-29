/** Swap values within an array. This function mutates the array. */
export function swapValues$($array: number[], indexA: number, indexB: number) {
  const temp = $array[indexA];
  $array[indexA] = $array[indexB];
  $array[indexB] = temp;
}