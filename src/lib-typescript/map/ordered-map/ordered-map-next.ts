import { isSomeArray, type SomeArray } from '../../array/is-array/is-array';
import { isEmptyArray } from '../../array/is-empty-array/is-empty-array';
import { isSomeRecord } from '../../is-record/is-record';
import { isNullish } from '../../nullability/is-nullish/is-nullish';
import { isBetween } from '../../number/is-between/is-between';
import { forEachOwnProperty } from '../../object/for-each-own-property/for-each-own-property';
import { isSomeSet, type SomeSet } from '../../set/is-set/is-set';
import { isSomeMap } from '../is-map/is-map';
import { isSomeOrderedMap, type SomeOrderedMap } from './is-ordered-map/is-ordered-map';

type EntryGetterByKey<Key, Value> = ((key: PropertyKey, value: unknown) => [key: Key, value: Value]);

type EntryGetterByIndex<Key, Value> = ((index: number, value: unknown) => [key: Key, value: Value]);

export class OrderedMap<Key, Value> {
  // The internal data is available so non-mutating operations can be run directly on that
  map: Map<Key, Value> = new Map();
  keys: Key[] = [];

  // Setup
  // == handle ordered map
  constructor(input: SomeOrderedMap);

  // == handle map
  constructor(input: Map<Key, Value>);

  // == handle record
  constructor(input: Record<PropertyKey, Value>, getEntryByKey: EntryGetterByKey<Key, Value>);

  // == handle other data structures
  constructor(input: SomeArray | SomeSet, getEntryByIndex: EntryGetterByIndex<Key, Value>);

  constructor(input: Map<Key, Value> | Record<PropertyKey, Value> | SomeArray | SomeSet | void,
    getEntry?: EntryGetterByKey<Key, Value> | EntryGetterByIndex<Key, Value>
  ) {
    // ordered map
    if (isSomeOrderedMap(input)) {
      this.map = new Map(input.map);
      this.keys = input.keys.slice();
      return;
    }

    // == map
    if (isSomeMap(input)) {
      for (const [key, value] of input.entries()) {
        this.map.set(key, value);
        this.keys.push(key);
      }
      return;
    }

    // == record
    if (isSomeRecord(input) && !isNullish(getEntry)) {
      forEachOwnProperty(input, objectKey => {
        const [key, value] = (getEntry as EntryGetterByKey<Key, Value>)(objectKey, input?.[objectKey]);
        this.map.set(key, value);
        this.keys.push(key);
      });
      return;
    }

    // == array
    if (isSomeArray(input) && !isNullish(getEntry)) {
      input.forEach((element, index) => {
        const [key, value] = getEntry(index, element);
        this.map.set(key, value);
        this.keys.push(key);
      });
      return;
    }

    // == set
    if (isSomeSet(input) && !isNullish(getEntry)) {
      let $index = 0;
      input.forEach((element) => {
        const [key, value] = getEntry($index, element);
        this.map.set(key, value);
        this.keys.push(key);
        $index++;
      });
      return;
    }
  }

  // Reading data
  /** Convenient method for accessing values via index. */
  getAt(index: number) {
    // only prevent undefined keys if the index is out of bounds, otherwise, it's totally possible for a map to use undefined as a key
    if (!isBetween(index, 0, this.keys.length)) return;
    return this.map.get(this.keys[index]);
  }

  /** Access the values in the same order as the keys in the keys array. */
  get values() {
    return this.keys.reduce((partial, currentKey) => {
      const mbValue = this.map.get(currentKey);
      if (!isNullish(mbValue)) {
        partial.push(mbValue);
      }
      return partial;
    }, [] as Value[]);
  }

  /** Get the first value. */
  get first() {
    return this.getAt(0);
  }

  /** Get the last value. */
  get last() {
    return this.getAt(this.keys.length - 1);
  }

  // Mutating data (it doesn't include sorting)
  /** Adds a new element with a specified key and value to the Map. If an element with the same key already exists, the element will be updated. */
  set(key: Key, value: Value) {
    // == key already exists
    if (this.map.has(key)) {
      this.map.set(key, value);
      return this;
    }

    // == key is new
    this.map.set(key, value);
    this.keys.push(key);
    return this;
  }

  /** Removes the last value and returns it. If there are no values, undefined is returned and nothing is modified. */
  pop() {
    // only prevent undefined key if the array was empty, otherwise, it is possbible to use undefined as a key in a map
    if (isEmptyArray(this.keys)) return;

    const mbKey = this.keys.pop();
    // == key is not nullish
    if (!isNullish(mbKey)) {
      const mbItem = this.map.get(mbKey);
      // - get item to be returned later to mimic the native .pop() method
      // - delete element from map
      this.map.delete(mbKey);
      return mbItem;
    }
  }

  /** Removes a value. It returns true if a value existed and has been removed, or false if the value does not exist. */
  delete(key: Key) {
    // - find key in the array
    const mbKeyIndex = this.keys.findIndex((item) => item === key);
    // == didn't find key in the array
    if (mbKeyIndex === -1) {
      // - still try to remove from map directly
      return this.map.delete(key);
    }
    // == found key in the array
    // - try to access key
    const mbKey = this.keys[mbKeyIndex];
    // - remove from the array
    this.keys.splice(mbKeyIndex, 1);
    // - remove from the map
    if (!isNullish(mbKey)) {
      return this.map.delete(mbKey);
    }
    return false;
  }

  /** Removes all elements from both the map and the array. */
  clear() {
    this.map.clear();
    this.keys.splice(0);
  }

  /** It returns an array of map entries in the order defined in the keys array. */
  entries() {
    return this.keys.reduce((partial, currentKey) => {
      const mbValue = this.map.get(currentKey);
      if (!isNullish(mbValue)) {
        partial.push([currentKey, mbValue]);
      }
      return partial;
    }, [] as Array<[Key, Value]>);
  }
}
