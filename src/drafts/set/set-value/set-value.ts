/** It represents the values inside the set. */
export type SetValue<S extends Set<unknown>> = NonNullable<ReturnType<ReturnType<S['values']>['next']>['value']>;