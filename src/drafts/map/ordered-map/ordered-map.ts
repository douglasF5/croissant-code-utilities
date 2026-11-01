import { isNullish } from '../../nullability/is-nullish/is-nullish';

type OrderedMapKey = string | number;
type OrderedMapCreateOptions<Key extends OrderedMapKey, Value> =
  | {
    from: 'array';
    arraySource: Value[];
    getKey: (item: Value, index: number) => Key;
  }
  | {
    from: 'keyValueTuples';
    arraySource: Array<[key: Key, value: Value]>;
  }
  | {
    from: 'object';
    objectSource: Record<Key, Value>;
  }
  | {
    from: 'map';
    mapSource: Map<Key, Value>;
  };

export class OrderedMap<Key extends OrderedMapKey, Value> {
  #map: Map<Key, Value> = new Map();
  #keysArray: Key[] = [];

  // SETUP
  constructor(
    input: OrderedMap<Key, Value> | OrderedMapCreateOptions<Key, Value>
  ) {
    // Case: input is an instance of a ordered map
    if (input instanceof OrderedMap) {
      this.#keysArray = input.toKeysArray();
      this.#map = input.toMap();
      return;
    }

    // Case: input is a create options object
    // Case: create from array
    if (input.from === 'array') {
      input.arraySource.forEach((item, index) => {
        const key = input.getKey(item, index);
        // Case: map already has this key (duplicated keys)
        if (this.#map.has(key)) {
          // Step: set the value in the map normally – this will override the data that is already there
          this.#map.set(key, item);
          // Step: return without pushing the duplicated key into the array
          return;
        }
        // Case: new key
        this.#map.set(key, item);
        this.#keysArray.push(key);
      });
      return;
    }

    // Case: create from tuples
    if (input.from === 'keyValueTuples') {
      input.arraySource.forEach(([key, value]) => {
        // Case: map already has this key (duplicated keys)
        if (this.#map.has(key)) {
          // Step: set the value in the map normally – this will override the data that is already there
          this.#map.set(key, value);
          // Step: return without pushing the duplicated key into the array
          return;
        }

        // Case: key is new
        this.#map.set(key, value);
        this.#keysArray.push(key);
      });
      return;
    }

    // Case: create from object
    if (input.from === 'object') {
      for (const key in input.objectSource) {
        this.#keysArray.push(key);
        this.#map.set(key, input.objectSource[key]);
      }
      return;
    }

    // Case: create from map
    if (input.from === 'map') {
      // Step: just assign input to the internal map
      this.#map = input.mapSource;

      // Step: push keys into the internal keys array
      this.#map.forEach((_, key) => {
        this.#keysArray.push(key);
      });
      return;
    }
  }

  // READING DATA
  /** Maps over the values and it returns a new array. */
  mapToArray<R>(
    mapper: (item: Value | undefined, index: number, key: Key) => R
  ) {
    // Case: map is empty, return emtpy array
    if (this.#map.size === 0) return [];

    // Case: keys array is empty
    if (this.#keysArray.length === 0) {
      // Step: try to iterate over the map directly
      const $resultArray: R[] = [];
      // Create index because mapper expects it but map.forEach() doesn't have it
      let $index = 0;
      this.#map.forEach((value, key) => {
        $resultArray.push(mapper(value, $index, key));
        $index++;
      });

      return $resultArray;
    }

    // Case: keys array is not empty
    // Step: iterate over the array, then access the values in the map and apply the mapper function
    return this.#keysArray.map((key, index) => {
      return mapper(this.#map.get(key), index, key);
    });
  }

  /** Returns a new array of values that meet the condition specified in a callback function. */
  filterToArray(
    filter: (item: Value, index: number, key: Key) => boolean
  ): Value[] {
    // Case: map is empty, return emtpy array
    if (this.#map.size === 0) return [];

    const $resultArray: Value[] = [];

    // Case: keys array is empty
    if (this.#keysArray.length === 0) {
      let $index = 0;
      this.#map.forEach((value, key) => {
        const shouldKeep = filter(value, $index, key);
        if (shouldKeep) {
          $resultArray.push(value);
        }
        $index++;
      });
    }

    // Case: keys array is not empty
    this.#keysArray.forEach((key, index) => {
      const maybeValue = this.#map.get(key);
      if (!isNullish(maybeValue)) {
        const shouldKeep = filter(maybeValue, index, key);
        if (shouldKeep) {
          $resultArray.push(maybeValue);
        }
      }
    });

    return $resultArray;
  }

  /** It returns a new array of the values stored in the array record. */
  toValuesArray() {
    return this.filterToArray((item) => !isNullish(item));
  }

  /** It returns a new array of the keys stored in the array record. */
  toKeysArray() {
    return [...this.#keysArray];
  }

  /** It returns a new map of the values stored in the array record. */
  toMap() {
    return new Map(this.#map);
  }

  /** Get a value by a specified key. */
  getByKey(key: Key) {
    return this.#map.get(key);
  }

  /** Get a value by a specified index. */
  getByIndex(index: number) {
    const maybeKey = this.#keysArray[index];
    if (!isNullish(maybeKey)) {
      return this.#map.get(maybeKey);
    }
  }

  /** Get the size of the map. */
  get size() {
    return this.#map.size;
  }

  /** Get the first value. */
  get first() {
    return this.getByIndex(0);
  }

  /** Get the last value. */
  get last() {
    return this.getByIndex(this.#keysArray.length - 1);
  }

  /** Performs the specified action for each value. */
  forEach(callback: (item: Value, index: number, key: Key) => void) {
    // Case: keys array or map are not empty
    if (this.#keysArray.length > 0 && this.#map.size > 0) {
      this.#keysArray.forEach((key, index) => {
        const maybeItem = this.#map.get(key);
        if (!isNullish(maybeItem)) {
          callback(maybeItem, index, key);
        }
      });
    }

    // Case: keys array or map are empty – do nothing
  }

  /** It checks whether a key exists in the map. */
  has(key: Key) {
    this.#map.has(key);
  }

  // UPDATING VALUES
  /** Adds a new element with a specified key and value to the Map. If an element with the same key already exists, the element will be updated. */
  set(key: Key, value: Value) {
    // Case: key already exists
    if (this.#map.has(key)) {
      this.#map.set(key, value);
      return this;
    }

    // Case: key is new
    this.#map.set(key, value);
    this.#keysArray.push(key);
    return this;
  }

  /** Removes the last value and returns it. If there are no values, undefined is returned and nothing is modified. */
  pop() {
    // Case: keys array is empty, do nothing
    if (this.#keysArray.length === 0) return;

    // Case: keys array is not empty, proceed
    const maybeKey = this.#keysArray.pop();

    // Case: key is not nullable, proceed
    if (!isNullish(maybeKey)) {
      // Case: map is empty, do nothing
      if (this.#map.size === 0) return;

      // Case: map is not empty, proceed
      const item = this.#map.get(maybeKey);
      this.#map.delete(maybeKey);
      return item;
    }

    // Case: key is nullable, do nothing
  }

  /** Removes a value. It returns true if a value existed and has been removed, or false if the value does not exist. */
  delete(key: Key) {
    // Case: map and keys array are empty
    if (this.#map.size === 0 && this.#keysArray.length === 0) return false;

    // Step: find key in the array
    const maybeKeyIndex = this.#keysArray.findIndex((item) => item === key);
    // Case: didn't find key in the array
    if (maybeKeyIndex === -1) {
      // Step: still try to remove from map directly
      return this.#map.delete(key);
    }
    // Case: found key in the array
    // Step: try to access key
    const maybeKey = this.#keysArray[maybeKeyIndex];
    // Step: remove from the array
    this.#keysArray.splice(maybeKeyIndex, 1);
    // Step: remove from the map
    if (!isNullish(maybeKey)) {
      return this.#map.delete(maybeKey);
    }
    return false;
  }
}
