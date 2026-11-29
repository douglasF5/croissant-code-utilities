import type { SomeMap } from '../is-map/is-map';

/** It represents the values inside the map. */
export type MapValue<M extends SomeMap> = NonNullable<ReturnType<M['get']>>;

/** It represents the keys inside the map. */
export type MapKey<M extends SomeMap> = NonNullable<ReturnType<ReturnType<M['keys']>['next']>['value']>;