/** It represents a string with known string values at the beggining or at the end. */
export type Affix<Value extends string, Prefix extends string = '', Suffix extends string = ''> = `${Prefix}${Value}${Suffix}`;

/** Composes a string with a prefix and/or suffix. */
export function withAffix<Value extends string, Prefix extends string = '', Suffix extends string = ''>(value: string, prefix = '', suffix = '') {
  return `${prefix}${value}${suffix}` as Affix<Value, Prefix, Suffix>;
}
