/** Constant function with type predicate for the `any` type. */
export function isAny(_: unknown): _ is any { return true };
/** Constant function with type predicate for the `unknown` type. */
export function isUnknown(_: unknown): _ is unknown { return true };
