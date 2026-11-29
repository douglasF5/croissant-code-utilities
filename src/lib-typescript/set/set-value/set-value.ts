import type { SomeSet } from '../is-set/is-set';

/** It represents the values inside the set. */
export type SetValue<S extends SomeSet> = NonNullable<ReturnType<ReturnType<S['values']>['next']>['value']>;