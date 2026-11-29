import { addOrDelete$ } from '../add-or-delete/add-or-delete';

/** Adds multiple elements to a set. */
export function addToSet$<T>($set: Set<T>, ...input: T[]) {
  input.forEach(element => $set.add(element));
  return $set;
}

/** Deletes multiple elements from a set. */
export function deleteFromSet$<T>($set: Set<T>, ...input: T[]) {
  input.forEach(element => $set.delete(element));
}

/** Adds elements to a set if they aren't already there, otherwise, it deletes the elements from the set. */
export function addOrDeleteMany$<T>($set: Set<T>, ...input: T[]) {
  input.forEach(element => addOrDelete$($set, element));
  return $set;
}