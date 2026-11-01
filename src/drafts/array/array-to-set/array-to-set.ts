import { isNullish } from '../../nullability/is-nullish/is-nullish';

export function arrayToSet<Item, Identity>(
  array: Item[],
  getIdentity?: (input: Item, index: number) => Identity
): Set<Item> {
  if (isNullish(getIdentity)) return new Set(array);

  const identitiesSet = new Set<Identity>();
  const valuesSet = new Set<Item>();

  array.forEach((item, index) => {
    const identity = getIdentity(item, index);
    if (identitiesSet.has(identity)) {
      return;
    }
    identitiesSet.add(identity);
    valuesSet.add(item);
  });

  return valuesSet;
}
