import { isString } from '../string/is-string/is-string';

type TypePredicate<T> = (value: unknown) => value is T;
type RequirementValidator<T, A> = (value: T, argument: A) => boolean;
type RequirementConfig<R> = {
  [K in keyof R]?: R[K] extends RequirementValidator<any, infer A> ? A : never;
};

function createSchemaFactory<
  T,
  R extends Record<string, RequirementValidator<T, any>>
>(typePredicate: TypePredicate<T>, requirementValidators: R) {
  return (requirements: RequirementConfig<R>) =>
  ({
    validate: (value: unknown): value is T => {
      if (typePredicate(value)) {
        for (const requirementKey in requirements) {
          const requirementValue = requirements[requirementKey];
          const maybeRequirementValidator =
            requirementValidators[requirementKey];

          if (maybeRequirementValidator === undefined) continue;
          if (maybeRequirementValidator(value, requirementValue)) continue;
          return false;
        }
        return true;
      }

      return false;
    },
  } as const);
}

const string = createSchemaFactory(isString, {
  length: (value, targetLength: number) => value.length === targetLength,
});

/**
 * const numberSubTypesEnum = createEnumObject(["nonNegative", "integer"];
 * const number = createSchemaFactory(isNumber, // requirements of a number); // this is a schema factory
 * const nonNegativeInteger = number({
 *  nonNegative: true,
 *  integer: true
 *  subTypes: [numberSubTypesEnum.nonNegative, numberSubTypesEnum.integer])
 * }) // this is a schema
 */

const stringSchema = string({
  length: 3,
  // startsWith: 'user',
});

const result = stringSchema.validate('a');

export function createOptionsList(options: Record<string, string>) {
  let $string: string = '';
  const _options: Record<string, () => typeof _options> = {};

  for (const option in options) {
    const value = options[option];
    _options[option] = () => {
      $string += value;
      return _options;
    };
  }

  return {
    ..._options,
    getValue: () => $string,
  };
}

class OptionsList {
  #string: string = '';
  #options: Record<string, string>;

  constructor(options: Record<string, string>) {
    this.#options = options;
  }
}
