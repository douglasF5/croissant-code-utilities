import { isArrayOf } from '../../../array/is-array/is-array';
import type { PredicativeGuard } from '../../../type-guard/predicative-guards/predicative-guards';
import { isMapOf } from '../../is-map/is-map';
import { OrderedMap } from '../ordered-map-next';

/** It represents the most loose shape of an ordered map. */
export type SomeOrderedMap = OrderedMap<any, any>;

/** Checks whether a value is an ordered map object instantiated directly from the OrderedMap class. */
export function isSomeOrderedMap(input: unknown): input is SomeOrderedMap {
  return input instanceof OrderedMap && Object.getPrototypeOf(input) === OrderedMap.prototype;
}

/** Checks if a value is an ordered map. */
export function isOrderedMapOf<K, V>(input: unknown, keyPredicate: PredicativeGuard<K>, valuePredicate: PredicativeGuard<V>): input is OrderedMap<K, V> {
  // - check if input is a valid map object instantiated directly from the Map class
  if (!(isSomeOrderedMap(input))) return false;

  // - check if all internal data structures pass type check
  return isMapOf(input.map, keyPredicate, valuePredicate)
    && isArrayOf(input.keys, keyPredicate);
}
