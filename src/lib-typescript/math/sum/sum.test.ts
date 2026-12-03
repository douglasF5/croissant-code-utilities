import { describe, expect, test } from "vitest";
import { sum } from "./sum";

describe("sum", () => {
  test("sums multiple numbers", () => {
    expect(sum(1, 2, 3)).toBe(6);
  });

  test("sums two numbers", () => {
    expect(sum(10, 20)).toBe(30);
  });

  test("returns 0 for no arguments", () => {
    expect(sum()).toBe(0);
  });

  test("returns the number itself for a single argument", () => {
    expect(sum(5)).toBe(5);
  });

  test("handles negative numbers", () => {
    expect(sum(-1, -2, -3)).toBe(-6);
  });

  test("handles mixed positive and negative numbers", () => {
    expect(sum(10, -5, 3)).toBe(8);
  });
});
