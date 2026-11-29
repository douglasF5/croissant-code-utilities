import { invoke } from '../../function/invoke/invoke';
import { isNullish } from '../../nullability/is-nullish/is-nullish';

type LinkedMapKey = string | number;

type LinkedMapNode<Key extends LinkedMapKey, Value> = {
  key: Key;
  value: Value;
  previousKey: Key | null;
  nextKey: Key | null;
};

type LinkedMapIterationOptions<Key extends LinkedMapKey, Value> = {
  startKey: Key | null;
  endKey?: Key | null;
  defineStop?: (value: Value, key: Key, iterationCount: number) => boolean;
  direction: 'leftToRight' | 'rightToLeft';
};

/** Data structure that stores a map where the values are nodes that can point to other nodes in the map similar to a double linked list. */
export class LinkedMap<Key extends LinkedMapKey, Value> {
  private _map = new Map<Key, LinkedMapNode<Key, Value>>();
  private _headKey: Key | null = null;
  private _tailKey: Key | null = null;

  // READING DATA
  /** It returns a shallow copy of the internal map. */
  get toMap() {
    return new Map(this._map);
  }

  /** Size of the map. */
  get size() {
    return this._map.size;
  }

  /** Get a node by key. */
  get(key: Key) {
    return this._map.get(key);
  }

  /** Checks if a node exists in the map. */
  has(key: Key) {
    return this._map.has(key);
  }

  /** Get the first node in the map. */
  get head() {
    if (!isNullish(this._headKey)) {
      return this._map.get(this._headKey);
    }
  }

  /** Get the last node in the map. */
  get tail() {
    if (!isNullish(this._tailKey)) {
      return this._map.get(this._tailKey);
    }
  }

  /** Get the next node for a given key. */
  getNext(key: Key) {
    const maybeCurrentNode = this._map.get(key);
    if (
      !isNullish(maybeCurrentNode) &&
      !isNullish(maybeCurrentNode.nextKey)
    ) {
      return this._map.get(maybeCurrentNode.nextKey);
    }
  }

  /** Get the previous node for a given key. */
  getPrevious(key: Key) {
    const maybeCurrentNode = this._map.get(key);
    if (
      !isNullish(maybeCurrentNode) &&
      !isNullish(maybeCurrentNode.previousKey)
    ) {
      return this._map.get(maybeCurrentNode.previousKey);
    }
  }

  /** Iterate over the data and apply a function to each item. */
  forEach(
    callback: (value: Value, key: Key, iterationCount: number) => void,
    options: Partial<LinkedMapIterationOptions<Key, Value>>
  ) {
    // Step: resolve options
    const resolvedOptions: LinkedMapIterationOptions<Key, Value> = {
      startKey: options?.startKey ?? this._headKey,
      endKey: options?.endKey ?? this._tailKey,
      defineStop: options?.defineStop,
      direction: options?.direction ?? 'leftToRight',
    };

    // Step: try to access the start node
    const maybeStartNode = !isNullish(resolvedOptions.startKey)
      ? this._map.get(resolvedOptions.startKey)
      : null;

    // Case: cannot access start node
    if (isNullish(maybeStartNode)) return;

    // Case: could access start node
    // Step: start iteration flags
    let $iterationCount = 0;
    let $currentNode: LinkedMapNode<Key, Value> = maybeStartNode;

    // Step: loop over the nodes
    while (true) {
      // Step: run the callback
      callback($currentNode.value, $currentNode.key, $iterationCount);

      // Step: define next node
      // Case: left to right
      if (resolvedOptions.direction === 'leftToRight') {
        // Step: try to access node
        const maybeNextNode = !isNullish($currentNode.nextKey)
          ? this._map.get($currentNode.nextKey)
          : null;

        // Case: next node is not null
        if (!isNullish(maybeNextNode)) {
          // Step: check if it should stop
          const shouldStop = invoke<boolean>(() => {
            // Case: from define callback
            if (!isNullish(resolvedOptions.defineStop)) {
              return resolvedOptions.defineStop(
                maybeNextNode.value,
                maybeNextNode.key,
                $iterationCount
              );
            }

            // Case: from end key
            return resolvedOptions.endKey === maybeNextNode.key;
          });
          if (shouldStop) {
            break;
          }
          // Step: update current node
          $currentNode = maybeNextNode;
          // Step: update count
          $iterationCount++;
          continue;
        }

        // Step: no next node, break out of the loop
        break;
      }

      // Case: right to left
      if (resolvedOptions.direction === 'rightToLeft') {
        // Step: try to access node
        const maybePreviousNode = !isNullish($currentNode.previousKey)
          ? this._map.get($currentNode.previousKey)
          : null;

        // Case: next node is not null
        if (!isNullish(maybePreviousNode)) {
          // Step: check if it should stop
          const shouldStop = invoke<boolean>(() => {
            // Case: from define callback
            if (!isNullish(resolvedOptions.defineStop)) {
              return resolvedOptions.defineStop(
                maybePreviousNode.value,
                maybePreviousNode.key,
                $iterationCount
              );
            }

            // Case: from end key
            return resolvedOptions.endKey === maybePreviousNode.key;
          });
          if (shouldStop) {
            break;
          }
          // Step: update current node
          $currentNode = maybePreviousNode;
          // Step: update count
          $iterationCount++;
          continue;
        }

        // Step: no previous node, break out of the loop
        break;
      }

      // This should never happen, but for safety, break out of the loop when direction is not defined to avoid undesired infinite loops
      break;
    }
  }

  // MUTATING DATA
  /**
   * It adds a new entry to the map at the end of the double linked list. If key already exists, it doesn't update it. It returns true if a new value was added or false if it wasn't.
   */
  add(key: Key, value: Value) {
    // Case: key already exists
    if (this._map.has(key)) return false;

    // Case: empty map
    if (this._map.size === 0) {
      this._headKey = key;
      this._tailKey = key;
      this._map.set(key, { key, value, previousKey: null, nextKey: null });
      return true;
    }

    // Case: non-empty map
    // Step: try to get the tail node
    const maybeTailNode = !isNullish(this._tailKey)
      ? this._map.get(this._tailKey)
      : null;

    // Case: could find the tail node
    if (!isNullish(maybeTailNode)) {
      // Step: define the new node
      const newNode = {
        key,
        value,
        previousKey: maybeTailNode.key,
        nextKey: null,
      };
      // Step: connect the new node after the tail node
      this._connectNodeAfter(maybeTailNode, newNode);
      // Step: add the new node as an entry to the map
      this._map.set(key, newNode);

      return true;
    }

    // Case: cannot find the tail node
    return false;
  }

  /**
   * Updates value in-place if key already exists (order unchanged), otherwise add a new node. Returns true if the operation succeded or false if nothing was updated.
   */
  set(key: Key, value: Value) {
    // Step: try to access the node
    const maybeNode = this._map.get(key);

    // Case: node or key already exist
    if (!isNullish(maybeNode)) {
      maybeNode.value = value;
      return true;
    }

    // Case: node or key does not exist
    return this.add(key, value);
  }

  /**
   * Inserts a new node right after the target key only if the key exists. Returns true if the operation succeded or false if nothing was updated.
   */
  insertAfter(targetKey: Key, newKey: Key, value: Value) {
    // Step: try to access the target node
    const maybeTargetNode = this._map.get(targetKey);

    // Case: cannot find target node
    if (isNullish(maybeTargetNode)) return false;

    // Case: could find target node
    // Step: try to access the node to be inserted
    const maybeExistingNode = this._map.get(newKey);

    // Case: node already exists
    if (!isNullish(maybeExistingNode)) {
      // Step: update the value in place
      maybeExistingNode.value = value;
      this._disconnectNode(maybeExistingNode);
      this._connectNodeAfter(maybeTargetNode, maybeExistingNode);
      return true;
    }

    // Case: does not already exist
    // Step: create new node
    const newNode = {
      key: newKey,
      value,
      previousKey: null,
      nextKey: null,
    };
    // Step: connect new node
    this._connectNodeAfter(maybeTargetNode, newNode);
    // Step: add new node to the map
    this._map.set(newKey, newNode);
    return true;
  }

  /**
   * Inserts a new node right before the target key only if the key exists. Returns true if the operation succeded or false if nothing was updated.
   */
  insertBefore(targetKey: Key, newKey: Key, value: Value) {
    // Step: try to access the target node
    const maybeTargetNode = this._map.get(targetKey);

    // Case: cannot find target node
    if (isNullish(maybeTargetNode)) return false;

    // Case: could find target node
    // Step: try to access the node to be inserted
    const maybeExistingNode = this._map.get(newKey);

    // Case: node already exists
    if (!isNullish(maybeExistingNode)) {
      // Step: update the value in place
      maybeExistingNode.value = value;
      this._disconnectNode(maybeExistingNode);
      this._connectNodeBefore(maybeTargetNode, maybeExistingNode);
      return true;
    }

    // Case: does not already exist
    // Step: create new node
    const newNode = {
      key: newKey,
      value,
      previousKey: null,
      nextKey: null,
    };
    // Step: connect new node
    this._connectNodeBefore(maybeTargetNode, newNode);
    // Step: add new node to the map
    this._map.set(newKey, newNode);
    return true;
  }

  /**
   * Disconnect and delete a node.
   */
  delete(key: Key) {
    // Case: node is not in the map
    const maybeNode = this._map.get(key);
    // Step: try to disconnect node
    if (!isNullish(maybeNode)) {
      this._disconnectNode(maybeNode);
    }
    // Step: delete entry from the map
    return this._map.delete(key);
  }

  // INTERNAL HELPERS
  /** Adjust the pointers of adjacent nodes to insert an incoming node before a target node. */
  private _connectNodeAfter(
    targetNode: LinkedMapNode<Key, Value>,
    incomingNode: LinkedMapNode<Key, Value>
  ) {
    // Step: try to access node after the target
    const maybeAfterTargetNode = !isNullish(targetNode.nextKey)
      ? this._map.get(targetNode.nextKey)
      : null;

    // Case: target node is tail
    if (this._tailKey === targetNode.key && isNullish(maybeAfterTargetNode)) {
      // Step: point next pointer from target to incoming node
      targetNode.nextKey = incomingNode.key;
      // Step: point previous pointer from incoming to target node
      incomingNode.previousKey = targetNode.key;
      // Step: update tail key to point to incoming node
      this._tailKey = incomingNode.key;
      return;
    }

    // Case: target is not tail
    if (!isNullish(maybeAfterTargetNode)) {
      // Step: point next pointer from target to incoming node
      targetNode.nextKey = incomingNode.key;
      // Step: point previous pointer from incoming to target node
      incomingNode.previousKey = targetNode.key;
      // Step: point next pointer from incoming to target after node
      incomingNode.nextKey = maybeAfterTargetNode.key;
      // Step: point previous pointer from target after node to next node
      maybeAfterTargetNode.previousKey = incomingNode.key;
    }
  }

  /** Adjust the pointers of adjacent nodes when inserting an incoming node after a target node. */
  private _connectNodeBefore(
    targetNode: LinkedMapNode<Key, Value>,
    incomingNode: LinkedMapNode<Key, Value>
  ) {
    // Step: try to access node before the target
    const maybeBeforeTargetNode = !isNullish(targetNode.previousKey)
      ? this._map.get(targetNode.previousKey)
      : null;

    // Case: target node is head
    if (this._headKey === targetNode.key && isNullish(maybeBeforeTargetNode)) {
      // Step: point previous pointer from target to incoming node
      targetNode.previousKey = incomingNode.key;
      // Step: point next pointer from incoming to target node
      incomingNode.nextKey = targetNode.key;
      // Step: update head key to point to incoming node
      this._headKey = incomingNode.key;
      return;
    }

    // Case: target is not head
    if (!isNullish(maybeBeforeTargetNode)) {
      // Step: point previous pointer from target to incoming node
      targetNode.previousKey = incomingNode.key;
      // Step: point next pointer from incoming to target node
      incomingNode.nextKey = targetNode.key;
      // Step: point previous pointer from incoming to target after node
      incomingNode.previousKey = maybeBeforeTargetNode.key;
      // Step: point previous pointer from target after node to next node
      maybeBeforeTargetNode.nextKey = incomingNode.key;
    }
  }

  /** Adjust the pointers of adjacent nodes when removing a given node. */
  private _disconnectNode(node: LinkedMapNode<Key, Value>) {
    // Step: try to access the previous and next nodes
    const maybePreviousNode = !isNullish(node.previousKey)
      ? this._map.get(node.previousKey)
      : null;

    const maybeNextNode = !isNullish(node.nextKey)
      ? this._map.get(node.nextKey)
      : null;

    // Step: isolate the node by updating both pointers to null
    node.previousKey = null;
    node.nextKey = null;

    // Case: node is head
    if (this._headKey === node.key && isNullish(maybePreviousNode)) {
      // Step: update head key
      this._headKey = !isNullish(maybeNextNode) ? maybeNextNode.key : null;
    }

    // Case: node is tail
    if (this._tailKey === node.key && isNullish(maybeNextNode)) {
      this._tailKey = !isNullish(maybePreviousNode)
        ? maybePreviousNode.key
        : null;
    }

    // Case: node is not head or tail
    // Step: update next node
    if (!isNullish(maybeNextNode)) {
      maybeNextNode.previousKey = !isNullish(maybePreviousNode)
        ? maybePreviousNode.key
        : null;
    }

    // Step: update previous node
    if (!isNullish(maybePreviousNode)) {
      maybePreviousNode.nextKey = !isNullish(maybeNextNode)
        ? maybeNextNode.key
        : null;
    }
  }
}
