// Regular array
const array = [1, 2, 3];

// The export provides only the necessary methods to interact with the data and may hide the rest, essentially creating a simpler interface
export const stack = {
  pop: () => array.pop(),
  push: (...items: number[]) => array.push(...items)
};