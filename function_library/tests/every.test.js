import { jest } from "@jest/globals";
import every from "../src/every.js";

describe("every: self-designed tests", () => {
  test("true when all pass", () => {
    expect(every([2, 4, 6], (n) => n % 2 === 0)).toBe(true);
  });
  test("false when one fails", () => {
    expect(every([2, 3, 6], (n) => n % 2 === 0)).toBe(false);
  });
  test("empty array is true", () => {
    expect(every([], () => false)).toBe(true);
  });
  test("null array is true", () => {
    expect(every(null, () => false)).toBe(true);
  });
  test("predicate gets value, index and array", () => {
    const fn = jest.fn(() => true);
    const arr = ["a"];
    every(arr, fn);
    expect(fn).toHaveBeenCalledWith("a", 0, arr);
  });
  test("stops at first failure", () => {
    const fn = jest.fn((n) => n < 2);
    every([1, 2, 3], fn);
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
