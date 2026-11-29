/** Remove elements from the array where predicate is true. */
export function removeFromArray$<T>($array: Array<T>, predicateFn: (element: T, index: number) => boolean) {
  // Removal is done in two passes to avoid mutating the array while it's being traversed
  const $indicesToBeRemoved: number[] = [];
  $array.forEach((element, index) => {
    if (!predicateFn(element, index)) {
      $indicesToBeRemoved.push(index);
    }
  });

  $indicesToBeRemoved.forEach(index => {
    $array.splice(index, 1);
  });
}