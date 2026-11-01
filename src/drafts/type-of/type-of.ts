export function typeOf(value: unknown) {
  // Idea: implement a more robust, reliable, and predictable typeof function than JS's native one.
  // - typeof NaN == "number" -> "NaN" (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#typeof_null)
  // - typeof null == "object" -> "null"
  // - typeof infinity == "number" -> "infinity"
}

// From https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#custom_method_that_gets_a_more_specific_type
function type(value: unknown) {
  if (value === null) {
    return 'null';
  }
  if (value === undefined) {
    return 'undefined';
  }
  const baseType = typeof value;
  // Primitive types
  if (!['object', 'function'].includes(baseType)) {
    return baseType;
  }

  // Symbol.toStringTag often specifies the "display name" of the
  // object's class. It's used in Object.prototype.toString().
  // @ts-ignore
  const tag = value[Symbol.toStringTag];
  if (typeof tag === 'string') {
    return tag;
  }

  // If it's a function whose source code starts with the "class" keyword
  if (
    baseType === 'function' &&
    Function.prototype.toString.call(value).startsWith('class')
  ) {
    return 'class';
  }

  // The name of the constructor; for example `Array`, `GeneratorFunction`,
  // `Number`, `String`, `Boolean` or `MyCustomClass`
  const className = value.constructor.name;
  if (typeof className === 'string' && className !== '') {
    return className;
  }

  // At this point there's no robust way to get the type of value,
  // so we use the base implementation.
  return baseType;
}
