---
name: reposition-in-array
description: Functions for moving an element to a different index in an array. This module provides two algorithms, one mutates the provided array, the other doesn't.
status: stable
---

# Module metadata
- Source code: **complete**
- Tests: **complete**
- Documentation: **complete**
- Dependencies: **internal**

# Usage
- To safely use `repositionInArray$`, make sure it's ok to mutate the array in place.
```ts
const $array = [1, 2, 3];
repositionInArray$($array, 0, 2);
console.log($array) //=> [2, 3, 1]
````
- `repositionInArray`, returns a shallow copy of the provided array.
```ts
const input = [1, 2, 3];
const output = repositionInArray(array, 0, 2);
console.log(output) //=> [2, 3, 1]
console.log(input === output) //=> false
````
