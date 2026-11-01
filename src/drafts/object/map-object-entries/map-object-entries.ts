/** Create a new object by applying transformations on the entries of an exisiting object. */
export function mapObjectEntries<
  I extends Record<string, unknown>,
  O extends Record<string, unknown>
>(
  object: I,
  mapper: (entry: [string, unknown], index: number) => [string, unknown]
): O {
  const transformedObject = Object.entries(object).reduce(
    (partial, current, index) => {
      const [key, value] = mapper(current, index);
      return {
        ...partial,
        [key]: value,
      };
    },
    {} as O
  );

  return transformedObject;
}
