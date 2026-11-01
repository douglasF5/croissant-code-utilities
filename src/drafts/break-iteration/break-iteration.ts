import { thrownTag } from '../catch-and-return/catch-and-return';
import type { Throws } from '../returns-or-throws/returns-or-throws';

/** Intentionally throws to break out looping contexts. Use it with `catchAndReturn` for safety. */
export function breakIteration(): Throws {
  throw { __tag: thrownTag, cause: 'breakIteration' };
}