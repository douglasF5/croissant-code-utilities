import { toErrorResult, toOkResult, unwrapResultWith, type ErrorResult, type OkResult, type Result } from '../result/result';

/** Function that creates the success result object. */
type SuccessFunction<Value> = (input: Value) => OkResult<Value>;
/** Function that creates the error result object. */
type ErrorFunction<ParseError> = (error: ParseError) => ErrorResult<ParseError>;
/** Function that creates the value. */
type CreateFunction<Value> = (...input: any[]) => Value;
/** Function that parses an input and returns either a successful result or an error one. */
type ParseFunction<Value, ParseError> = (
  input: unknown,
  createSuccess: SuccessFunction<Value>,
  createError: ErrorFunction<ParseError>,
  is: (input: unknown) => input is Value
) => Result<Value, ParseError>;

/** Create factories that can produce, parse, or type-check values. */
export class Factory<Value = unknown, ParseError = null> {
  /** Create new values. */
  create: CreateFunction<Value>;
  // Keep a private parse method to store the function passed in by the user.
  #parse: ParseFunction<Value, ParseError>;
  /** Type-check the value. */
  is: (input: unknown) => input is Value;

  // Private methods for building result objects.
  #success = (input: Value) => toOkResult(input);
  #error = (input: ParseError) => toErrorResult(input);

  constructor(
    create: CreateFunction<Value>,
    parse: ParseFunction<Value, ParseError>,
    is: (input: unknown) => input is Value
  ) {
    this.create = create;
    this.#parse = parse;
    this.is = is;
  }

  /** Type-check the input before creating a value. */
  parse(input: unknown) {
    // Special case: public parse method enriched with useful additional parameters
    return this.#parse(input, this.#success, this.#error, this.is);
  }

  parseUnrapped(input: unknown, fallback: Value) {
    return unwrapResultWith<Value, ParseError>(
      this.#parse(input, this.#success, this.#error, this.is),
      fallback
    );
  }
}
