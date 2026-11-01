type EventMap = Record<string, unknown[]>;
type EventHandler<Args extends unknown[]> = (
  ...args: Args
) => void | Promise<void>;

type WildcardHandler<Events extends EventMap> = <K extends keyof Events>(
  event: K,
  ...args: Events[K]
) => void | Promise<void>;

export class ActionsHub<Events extends EventMap> {
  private listeners: {
    [K in keyof Events]?: Set<EventHandler<Events[K]>>;
  } = {};

  private wildcardListeners?: Set<WildcardHandler<Events>>;

  // ---------------------------
  // ON
  // ---------------------------

  on<K extends keyof Events>(
    event: K,
    handler: EventHandler<Events[K]>
  ): () => void;

  on(event: '*', handler: WildcardHandler<Events>): () => void;

  on(event: keyof Events | '*', handler: unknown): () => void {
    if (event === '*') {
      const set = (this.wildcardListeners ??= new Set());
      set.add(handler as WildcardHandler<Events>);
      return () => set.delete(handler as WildcardHandler<Events>);
    }

    const set = (this.listeners[event] ??= new Set());
    set.add(handler as EventHandler<Events[typeof event]>);

    return () => set.delete(handler as EventHandler<Events[typeof event]>);
  }

  // ---------------------------
  // ONCE
  // ---------------------------

  once<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>) {
    const wrapper: EventHandler<Events[K]> = async (...args) => {
      this.off(event, wrapper);
      await handler(...args);
    };

    this.on(event, wrapper);
  }

  // ---------------------------
  // OFF
  // ---------------------------

  off<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): void;

  off(event: '*', handler: WildcardHandler<Events>): void;

  off(event: keyof Events | '*', handler: unknown) {
    if (event === '*') {
      this.wildcardListeners?.delete(handler as WildcardHandler<Events>);
      return;
    }

    this.listeners[event]?.delete(
      handler as EventHandler<Events[typeof event]>
    );
  }

  // ---------------------------
  // EMIT
  // ---------------------------

  async emit<K extends keyof Events>(event: K, ...args: Events[K]) {
    const calls: Promise<void>[] = [];

    const specific = this.listeners[event];
    if (specific) {
      for (const handler of specific) {
        calls.push(Promise.resolve(handler(...args)));
      }
    }

    const wildcard = this.wildcardListeners;
    if (wildcard) {
      for (const handler of wildcard) {
        calls.push(Promise.resolve(handler(event, ...args)));
      }
    }

    await Promise.all(calls);
  }
}

type MyEvents = {
  userCreated: [id: string];
  dataLoaded: [count: number, source: string];
  newCallback: [];
};

const ah = new ActionsHub<MyEvents>();
ah.on('dataLoaded', (a, b) => {});
ah.on('newCallback', () => {});
