import type { CallableWithOne } from '../function/callable/callable';
import { invokeAll } from '../function/invoke-all/invoke-all';
import { type ListenersStore } from '../listeners-store/listeners-store';

/** It represents a light-weight state store. */
export type Pod<T> = ListenersStore<CallableWithOne<T, unknown>> & { value: T; };

/** Creates light-weight state stores. */
export function createPod<T>(init: T): Pod<T> {
  return { value: init, listeners: new Set<CallableWithOne<T, unknown>>() };
}

/** Updates the value and run all callback functions. */
export function setPod$<T>($pod: Pod<T>, newValue: T) {
  // == value is the same as the current one
  if (Object.is(newValue, $pod.value)) return;
  // - set state and notify all subscribers
  $pod.value = newValue;
  invokeAll($pod.listeners, newValue);
}

/** It runs a guard function to decide if it can update the pod's value. */
export function setPodIf$<T>($pod: Pod<T>, newValue: T, guardFn: (next: T, current: T) => boolean) {
  return guardFn(newValue, $pod.value) && (setPod$($pod, newValue) ?? true);
}