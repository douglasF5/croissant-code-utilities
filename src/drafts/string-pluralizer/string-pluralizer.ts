type PluralPattern = `${string}:${string}:${string}`;
type ProcessPatternResult =
  | {
    passed: true;
    plural: string;
  }
  | {
    passed: false;
  };
type PluralDictionary<S extends string = string> = Record<
  S,
  | {
    method: 'replace';
    singular: string;
    plural: string;
  }
  | {
    method: 'pattern';
    pattern: PluralPattern;
  }
>;

export function createPluralizer<D extends PluralDictionary = PluralDictionary>(
  dictionary: D
) {
  return (word: keyof D, count: number = 1) => {
    if (word in dictionary) {
      const maybeEntry = dictionary[word];

      if (maybeEntry?.method === 'replace') {
        if (maybeEntry.singular === word) {
          return count === 1 ? maybeEntry.singular : maybeEntry.plural;
        }

        return word;
      }

      if (maybeEntry?.method === 'pattern') {
        const patternResult = processPluralPattern(maybeEntry.pattern);
        return patternResult.passed ? patternResult.plural : word;
      }
    }

    return word;
  };
}

const p = createPluralizer({
  a: {
    method: 'replace',
    singular: 'a',
    plural: 'as',
  },
  b: {
    method: 'pattern',
    pattern: 'b:b:bs',
  },
});

const a = p('a', 2);

function processPluralPattern(pattern: PluralPattern): ProcessPatternResult {
  if (pattern.includes(':')) {
    const [prefixPart, _singularPart, pluralPart] = pattern.split(':');

    if (prefixPart !== undefined && pluralPart !== undefined) {
      return {
        passed: true,
        plural: `${prefixPart}${pluralPart}`,
      };
    }

    return {
      passed: false,
    };
  }

  return {
    passed: false,
  };
}

// ===== explorations

// PLURALIZER 2
// type PluralDictionary = {
//   [key: string]:
//   | {
//     singularForm: string;
//     pluralPattern: string | `${string}:${string}`;
//   }
//   | undefined;
// };

// type PluralDictionaryKey = keyof PluralDictionary;

// function createPluralizer(dictionary: PluralDictionary) {
//   return (key: PluralDictionaryKey, count?: number) => {
//     // Case: Entry exists in dictionary
//     if (key in dictionary && dictionary[key] !== undefined) {
//       // Parse key variables
//       const _count = count ?? 1;
//       const { singularForm, pluralPattern } = dictionary[key];
//       const _singularForm = singularForm.split(' ')[0];

//       // Case: Count is 1
//       if (_count === 1) return _singularForm;

//       // Case: Count is different than 1
//       // Resolve plural pattern
//       const [fragA, fragB] = pluralPattern.split(':');

//       // Case: Plural fragment doesn't exist
//       if (fragB === undefined) return fragA;

//       // Case: Both fragments exist
//       const regexp = new RegExp(fragA + '$');
//       return _singularForm.replace(regexp, fragB);
//     }

//     // Case: Entry doesn't exist in dictionary
//     return;
//   };
// }

// // PLURALIZER 1
// // Takes in a dictionary and creates the pluralizer function
// type PluralDictionary1 = {
//   [key: string]:
//   | {
//     singularForm: string;
//     pluralForm: string;
//   }
//   | undefined;
// };

// function createPluralizer1(dictionary: PluralDictionary1) {
//   // Lookup
//   const lookUp = (key: string, count?: number) => {
//     if (key in dictionary) {
//       const _count = count ?? 1;
//       return _count === 1
//         ? dictionary[key]?.singularForm
//         : dictionary[key]?.pluralForm;
//     }
//     return;
//   };

//   // Replace
//   const replace = (singularForm: string, pattern: string, count?: number) => {
//     const _count = count ?? 1;
//     const _singularForm = singularForm.split(' ')[0];

//     if (_count === 1) return _singularForm;

//     const [singularFrag, pluralFrag] = pattern.split(':');

//     const regexp = new RegExp(singularFrag + '$');
//     return _singularForm.replace(regexp, pluralFrag);
//   };

//   return {
//     lookUp,
//     replace,
//   };
// }