// TYPES
type PathSeparator = '/' | ':' | '.';
const PATH_SEPARATORS_SET = new Set<PathSeparator>(['.', '/', ':']);

type PathTreeInput = {
  [key: string]: true | PathTreeInput;
};

// Build the type for the output tree
type PathTreeOutput<
  Tree extends PathTreeInput,
  Separator extends PathSeparator = '/',
  Path extends string = ''
> = {
    [Key in keyof Tree]: Tree[Key] extends true
    ? { path: JoinPath<Path, Extract<Key, string>, Separator>; }
    : {
      path: JoinPath<Path, Extract<Key, string>, Separator>;
    } & PathTreeOutput<
      Extract<Tree[Key], PathTreeInput>,
      Separator,
      JoinPath<Path, Extract<Key, string>, Separator>
    >;
  };

// Join paths using separator at the type level
type JoinPath<
  Path extends string,
  Key extends string,
  Separator extends PathSeparator
> = Path extends '' ? Key : `${Path}${Separator}${Key}`;

export class PathBuilder<
  Tree extends PathTreeInput,
  Path extends string = '',
  Separator extends PathSeparator = '/'
> {
  #pathTree: PathTreeOutput<Tree, Separator, Path>;
  #separator: Separator;
  #validationRegex: RegExp;

  constructor(input: Tree, separator?: Separator) {
    this.#pathTree = this.#buildTree(input);
    const parsedSeparator =
      separator !== undefined && PATH_SEPARATORS_SET.has(separator)
        ? separator
        : ('/' as Separator);
    this.#separator = parsedSeparator;
    this.#validationRegex = new RegExp(
      `(^[a-zA-Z]$)|(^[a-zA-Z][a-zA-Z0-9${parsedSeparator}]*[^${parsedSeparator}]$)`,
      'g'
    );
  }

  #buildTree(input: Tree, parentPath = '' as Path) {
    const pathTree: any = {};

    for (const key in input) {
      const value = input[key];
      const path =
        parentPath === '' ? key : `${parentPath}${this.#separator}${key}`;

      if (value === undefined) break;

      if (value === true) {
        pathTree[key] = { path };
      } else {
        pathTree[key] = {
          path,
          ...buildTaxonomy(value, path),
        };
      }
    }

    return pathTree as PathTreeOutput<Tree, Separator, Path>;
  }

  isValidPath(input: string) {
    return this.#validationRegex.test(input) && !input.includes('path');
  }

  match() {}
  getPath() {}
}

// Examples
const taxonomy = {
  number: {
    integer: {
      nonZero: true,
    },
    float: {
      nonNegative: true,
    },
  },
  string: {
    email: true,
    hash32b: true,
  },
} as const;

function buildTaxonomy<T extends PathTreeInput, P extends PathSeparator = '/'>(
  input: T,
  parentPath = '/'
) {
  const out: any = {};

  for (const key in input) {
    const value = input[key];
    const path = parentPath === '' ? key : `${parentPath}/${key}`;

    if (value === undefined) break;

    if (value === true) {
      out[key] = { path };
    } else {
      out[key] = {
        path,
        ...buildTaxonomy(value, path),
      };
    }
  }

  return out as PathTreeOutput<T, P>;
}

const t = buildTaxonomy(taxonomy);
const path = t.string.email.path;

export function isValidPath(input: string) {
  const regex = /(^[a-zA-Z]$)|(^[a-zA-Z][a-zA-Z0-9:/.]*[^:/.]$)/;
  return regex.test(input) && !input.includes('path');
}

export function match(input: string, pattern: string) {
  // Step: check if
}
