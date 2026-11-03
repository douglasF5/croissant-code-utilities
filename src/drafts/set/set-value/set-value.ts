import type { BaseSet } from '../is-set/is-set';

/** It represents the values inside the set. */
export type SetValue<S extends BaseSet> = NonNullable<ReturnType<ReturnType<S['values']>['next']>['value']>;