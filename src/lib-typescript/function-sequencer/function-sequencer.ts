type FunctionSequencerOptions = {
  keyCollisionResolution: 'reject' | 'replace' | 'retain';
};

export class FunctionSequencer {
  #functionsMap: Map<number, Set<() => void>>;
  #options: FunctionSequencerOptions;

  constructor(options?: Partial<FunctionSequencerOptions>) {
    this.#options = {
      keyCollisionResolution: options?.keyCollisionResolution ?? 'reject',
    };
    this.#functionsMap = new Map();
  }

  add(index: number, callbackFunction: () => void) {
    const resolvedIndex = Math.abs(Math.round(index));
    const maybeSet = this.#functionsMap.get(resolvedIndex);

    if (maybeSet === undefined) {
      this.#functionsMap.set(resolvedIndex, new Set([callbackFunction]));
      return this;
    }

    if (maybeSet.size < 1) {
      maybeSet.add(callbackFunction);
      return this;
    }

    switch (this.#options.keyCollisionResolution) {
      case 'reject': {
        return this;
      }
      case 'replace': {
        maybeSet.clear();
        maybeSet.add(callbackFunction);
        return this;
      }
      case 'retain': {
        maybeSet.add(callbackFunction);
        return this;
      }
      default: {
        return this;
      }
    }
  }

  run() {
    const indices = [...this.#functionsMap.keys()];
    indices
      .sort((a, b) => a - b)
      .forEach((key) => {
        const maybeSet = this.#functionsMap.get(key);
        if (maybeSet !== undefined) {
          maybeSet.forEach((callbackFunction) => callbackFunction());
        }
      });

    this.#functionsMap.clear();
  }
}
