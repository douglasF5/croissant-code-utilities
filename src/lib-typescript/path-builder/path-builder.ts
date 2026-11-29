import { toErrorResult, toOkResult, type Result } from '../result/result';

type PathSeparator = '/' | ':' | '.';
const PATH_SEPARATORS_SET = new Set<PathSeparator>(['.', '/', ':']);
const defaultKeys = {
  PATH: 'PATH',
  IS_TERMINAL: 'IS_TERMINAL',
} as const;

type PathTreeInput = {
  [key: string]: true | PathTreeInput;
};

type MatchErrorMessages =
  | 'Input is not a valid path string.'
  | 'Failed the matcher test.'
  | 'Input is not a valid path in the path tree.';

// Join paths using separator at the type level
type JoinPath<
  Path extends string,
  Key extends string,
  Separator extends PathSeparator
> = Path extends '' ? Key : `${Path}${Separator}${Key}`;

// Build the type for the output tree
type PathTreeOutput<
  Tree extends PathTreeInput,
  Separator extends PathSeparator = '/',
  Path extends string = string
> = {
    [Key in keyof Tree]: Tree[Key] extends true
    ? {
      [K in typeof defaultKeys.PATH]: JoinPath<
        Path,
        Extract<Key, string>,
        Separator
      >;
    } & {
      [T in typeof defaultKeys.IS_TERMINAL]: true;
    }
    : {
      [K in typeof defaultKeys.PATH]: JoinPath<
        Path,
        Extract<Key, string>,
        Separator
      >;
    } & PathTreeOutput<
      Extract<Tree[Key], PathTreeInput>,
      Separator,
      JoinPath<Path, Extract<Key, string>, Separator>
    >;
  };

export class PathBuilder<
  Tree extends PathTreeInput,
  Separator extends PathSeparator = '/'
> {
  #pathTree: PathTreeOutput<Tree, Separator>;
  #pathSeparator: PathSeparator;
  #validationRegex: RegExp;

  constructor(input: Tree, separator?: Separator) {
    this.#pathTree = this.#buildTree(input);

    const parsedSeparator =
      separator !== undefined && PATH_SEPARATORS_SET.has(separator)
        ? separator
        : ('/' as Separator);
    this.#pathSeparator = parsedSeparator;

    this.#validationRegex = new RegExp(
      `(^[a-zA-Z]$)|(^[a-zA-Z][a-zA-Z0-9${parsedSeparator}]*[^${parsedSeparator}]$)`,
      'g'
    );
  }

  #buildTree<Tree extends PathTreeInput, Separator extends PathSeparator = '/'>(
    $input: Tree,
    parentPath = '',
    pathSeparator: Separator = '/' as Separator
  ) {
    const _input = $input as any;

    for (const key in $input) {
      const maybeNode = $input[key];

      if (maybeNode === undefined) break;
      if (key in defaultKeys) continue;

      const path =
        parentPath === '' ? key : `${parentPath}${pathSeparator}${key}`;

      if (maybeNode === true) {
        _input[key] = {
          [defaultKeys.PATH]: path,
          [defaultKeys.IS_TERMINAL]: true,
        };
        continue;
      }

      _input[key][defaultKeys.PATH] = path;
      this.#buildTree(maybeNode, path, pathSeparator);
    }

    return _input as PathTreeOutput<Tree, Separator>;
  }

  pathString() {
    return this.#pathTree;
  }

  isValidPathString(input: string) {
    return (
      this.#validationRegex.test(input) && !input.includes(defaultKeys.PATH)
    );
  }

  isValidPath(input: string) {
    if (this.isValidPathString(input)) {
      const pathFragments = input.split(this.#pathSeparator);
      if (pathFragments.length === 0) return false;

      let $currentNode = this.#pathTree;

      for (const fragment of pathFragments) {
        const maybeNode = $currentNode[fragment] as
          | PathTreeOutput<Tree, Separator, string>
          | undefined;
        if (maybeNode === undefined) return false;
        if (maybeNode.IS_TERMINAL) return true;

        $currentNode = maybeNode;
      }
    }

    return false;
  }

  match(
    input: string,
    matcher: string | ((input: string) => boolean)
  ): Result<string, MatchErrorMessages> {
    if (!this.isValidPathString(input)) {
      return toErrorResult('Input is not a valid path string.');
    }

    if (!this.isValidPath(input)) {
      return toErrorResult('Input is not a valid path in the path tree.');
    }

    if (typeof matcher === 'string') {
      return input === matcher
        ? toOkResult(input)
        : toErrorResult('Failed the matcher test.');
    }

    return matcher(input)
      ? toOkResult(input)
      : toErrorResult('Failed the matcher test.');
  }
}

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

const t = new PathBuilder(taxonomy);
const a = t.pathString().number.float.nonNegative.PATH;

export const logPathOutput = () => {
  // console.log('before', taxonomy);
  console.log(
    'path: ',
    a,
    t.match('number//integer', t.pathString().number.float.PATH)
  );
  // console.log('after', buildPathTreeOutput(taxonomy));
};
