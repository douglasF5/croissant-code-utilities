import type { BaseMap } from '../is-map/is-map';

/** It represents the values inside the map. */
export type MapValue<M extends BaseMap> = NonNullable<ReturnType<M['get']>>;

/** It represents the keys inside the set. */
export type MapKey<M extends BaseMap> = NonNullable<ReturnType<ReturnType<M['keys']>['next']>['value']>;