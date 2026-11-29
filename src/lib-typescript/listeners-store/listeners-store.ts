import type { SomeCallable } from '../function/callable/callable';
import { invokeAll } from '../function/invoke-all/invoke-all';

/** It represents an object that stores a callbacks set. */
export type ListenersStore<Fn extends SomeCallable> = {
  listeners: Set<Fn>;
};

/** Helper function for adding a new function to a callbacks set. It mutates the set. */
export function addListener$<Fn extends SomeCallable>(
  store: ListenersStore<Fn>,
  listener: Fn
) {
  store.listeners.add(listener);
}

/** Helper function for calling all functions in the callbacks set. */
export function notify<Fn extends SomeCallable>(store: ListenersStore<Fn>, ...args: Parameters<Fn>) {
  invokeAll(store.listeners, ...args);
}