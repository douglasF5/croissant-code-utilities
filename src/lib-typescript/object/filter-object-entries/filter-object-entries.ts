/** Create a new object by filtering the entries from an exisiting object. */
export function filterObjectEntries<
  I extends Record<string, unknown>,
  O extends Record<string, unknown>
>(object: I, predicate: (entry: [string, unknown], index: number) => boolean) {
  const transformedObject = Object.entries(object)
    .filter((entry, index) => {
      return predicate(entry, index);
    })
    .reduce((partial, current) => {
      const [key, value] = current;
      return {
        ...partial,
        [key]: value,
      };
    }, {} as O);

  return transformedObject;
}
