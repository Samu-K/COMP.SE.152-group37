import { jest } from "@jest/globals";
import map from "../src/map.js";

describe("map: self-designed tests", () => {
  test("applies the function to every element", () => {
    expect(map([4, 8], (n) => n * n)).toEqual([16, 64]);
  });
  test("E2E-1: extracts prices from products", () => {
    expect(map([{ price: 1.5 }, { price: 2 }], (p) => p.price)).toEqual([1.5, 2]);
  });
  test("iteratee gets value, index and array", () => {
    const arr = ["a", "b"];
    const fn = jest.fn((v) => v);
    map(arr, fn);
    expect(fn).toHaveBeenNthCalledWith(1, "a", 0, arr);
    expect(fn).toHaveBeenNthCalledWith(2, "b", 1, arr);
  });
  test("empty array gives empty array", () => {
    expect(map([], (x) => x)).toEqual([]);
  });
  test("null and undefined give empty array", () => {
    expect(map(null, (x) => x)).toEqual([]);
    expect(map(undefined, (x) => x)).toEqual([]);
  });
  test("returns a new array and keeps the input unchanged", () => {
    const input = [1, 2];
    const out = map(input, (x) => x + 1);
    expect(out).not.toBe(input);
    expect(input).toEqual([1, 2]);
  });
  test("result has the same length as the input", () => {
    expect(map([1, 2, 3], () => undefined)).toHaveLength(3);
  });
});
