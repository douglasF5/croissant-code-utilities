import { describe, expect, test } from "vitest";
import { repositionInArray, repositionInArray$ } from "./reposition-in-array";

// Testing the variant that mutates the provided array
describe('Reposition element in array in place', () => {
  // == success paths
  test.each([
    [
      [1, 2, 3, 4, 5],
      2
    ],
    [
      [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }],
      { id: 2 }
    ]
  ])(
    'Moves an element to the specified index',
    (input, value) => {
      const status = repositionInArray$<number | { id: number }>(input, 1, 3);
      expect(input[3]).toEqual(value);
      expect(status).toBe(true);
    }
  )

  // == failed paths
  test('Empty array', () => {
    expect(
      repositionInArray$([], 1, 3)
    ).toBe(false);
  });

  test('Non-natural index', () => {
    expect(
      repositionInArray$([1, 2, 3], 0.5, 2)
    ).toBe(false);
  });

  test('Out-of-bound index', () => {
    expect(
      repositionInArray$([1, 2, 3], 0, 5)
    ).toBe(false);
  });

  test('Identical indices', () => {
    expect(
      repositionInArray$([1, 2, 3], 0, 0)
    ).toBe(false);
  });

  test('Start index greater than array length', () => {
    const input = [1, 2, 3];
    const output = repositionInArray$(input, 10, 0);
    expect(output).toBe(false);
  });
});

// Testing the variant that creates a new array
describe('Reposition element in array', () => {
  // == success paths
  test.each([
    [
      [1, 2, 3, 4, 5],
      2
    ],
    [
      [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }],
      { id: 2 }
    ]
  ])(
    'Moves an element to the specified index',
    (input, value) => {
      const newArray = repositionInArray<number | { id: number }>(input, 1, 3);
      expect(newArray).not.toBe(input);
      expect(newArray[3]).toEqual(value);
    }
  )

  // == failed paths
  test('Empty array', () => {
    const input: unknown[] = [];
    const output = repositionInArray<unknown>([], 1, 3);
    expect(input).not.toBe(output);
    expect(input).toEqual(output);
  });

  test('Non-natural index', () => {
    const input = [1, 2, 3];
    const output = repositionInArray(input, 0.5, 2);
    expect(input).not.toBe(output);
    expect(input).toEqual(output);
  });

  test('Out-of-bound index', () => {
    const input = [1, 2, 3];
    const output = repositionInArray(input, 0, 5);
    expect(input).not.toBe(output);
    expect(input).toEqual(output);
  });

  test('Identical indices', () => {
    const input = [1, 2, 3];
    const output = repositionInArray(input, 0, 0);
    expect(input).not.toBe(output);
    expect(input).toEqual(output);
  });
});
