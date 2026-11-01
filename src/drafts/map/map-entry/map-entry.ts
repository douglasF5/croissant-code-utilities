/** It represents the values inside the map. */
export type MapValue<M extends Map<unknown, unknown>> = NonNullable<ReturnType<M['get']>>;

/** It represents the keys inside the set. */
export type MapKey<M extends Map<unknown, unknown>> = NonNullable<ReturnType<ReturnType<M['keys']>['next']>['value']>;