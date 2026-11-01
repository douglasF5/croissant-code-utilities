export function repositionElementInArray<T>(
  array: T[],
  fromIndex: number,
  toIndex: number
) {
  if (fromIndex === toIndex) return array;

  const originIndex = fromIndex < 0 ? 0 : fromIndex;
  const destinationIndex =
    toIndex > array.length - 1 ? array.length - 1 : toIndex;

  const isDirectionLeftToRight = originIndex < destinationIndex;

  const updatedCollection = array.map((item, index) => {
    const isIndexInTravelRange = isDirectionLeftToRight
      ? index >= originIndex && index < destinationIndex
      : index <= originIndex && index > destinationIndex;
    const indexOffset = isDirectionLeftToRight ? index + 1 : index - 1;

    if (isIndexInTravelRange) return array[indexOffset];
    if (index === destinationIndex) return array[originIndex];

    return item;
  });

  return updatedCollection;

  // const direction = fromIndex < toIndex ? 'leftToRight' : 'rightToLeft';
  // const originIndex = Math.min(fromIndex, toIndex);
  // const destinationIndex = Math.max(fromIndex, toIndex);

  // const elementToBeMoved = array[originIndex];
  // const beforeOrigin = array.slice(0, originIndex);
  // const beforeDestination = array.slice(originIndex + 1, destinationIndex);
  // const elementAtDestination = array[destinationIndex];
  // const afterDestination = array.slice(destinationIndex + 1);

  // if (direction === 'leftToRight') {
  //   return [
  //     ...beforeOrigin,
  //     ...beforeDestination,
  //     elementAtDestination,
  //     elementToBeMoved,
  //     ...afterDestination,
  //   ];
  // }

  // return [
  //   ...beforeOrigin,
  //   elementAtDestination,
  //   elementToBeMoved,
  //   ...beforeDestination,
  //   ...afterDestination,
  // ];
}