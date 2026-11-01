import { isNullish } from '../../nullability/is-nullish/is-nullish';

export function uniqueBy<Item, Identity>(
  array: Item[],
  getIdentity?: (input: Item, index: number) => Identity
): Item[] {
  if (isNullish(getIdentity)) return Array.from(new Set(array));

  const identitiesSet = new Set<Identity>();

  return array.filter((item, index) => {
    const identity = getIdentity(item, index);
    if (identitiesSet.has(identity)) return false;
    identitiesSet.add(identity);
    return true;
  });
}
