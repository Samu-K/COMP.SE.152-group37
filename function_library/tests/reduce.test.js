import { jest } from "@jest/globals";
import reduce from "../src/reduce.js";

describe("reduce: self-designed tests", () => {
  describe("E2E-1: basket total", () => {
    test("sums prices of basket items", () => {
      const basket = [{ price: 2 }, { price: 3 }, { price: 5 }];
      expect(reduce(basket, (sum, item) => sum + item.price, 0)).toBe(10);
    });
    test("empty basket gives the initial value", () => {
      expect(reduce([], (sum, item) => sum + item.price, 0)).toBe(0);
    });
  });

  describe("with and without initial value", () => {
    test("without initial value the first element is the accumulator", () => {
      expect(reduce([1, 2, 3], (a, b) => a + b)).toBe(6);
    });
    test("without initial value the iteratee is called n-1 times", () => {
      const fn = jest.fn((a, b) => a + b);
      reduce([1, 2, 3], fn);
      expect(fn).toHaveBeenCalledTimes(2);
    });
    test("with initial value the iteratee is called n times", () => {
      const fn = jest.fn((a, b) => a + b);
      reduce([1, 2, 3], fn, 0);
      expect(fn).toHaveBeenCalledTimes(3);
    });
    test("explicit undefined initial value is respected", () => {
      const fn = jest.fn((acc, v) => v);
      reduce([1, 2], fn, undefined);
      expect(fn).toHaveBeenCalledTimes(2);
    });
    test("empty array without initial value returns undefined", () => {
      expect(reduce([], (a, b) => a + b)).toBeUndefined();
    });
    test("single element without initial value is returned unchanged", () => {
      const fn = jest.fn();
      expect(reduce([42], fn)).toBe(42);
      expect(fn).not.toHaveBeenCalled();
    });
  });

  describe("iteratee arguments", () => {
    test("receives accumulator, value, index and collection", () => {
      const arr = ["a", "b"];
      const fn = jest.fn((acc) => acc);
      reduce(arr, fn, "x");
      expect(fn).toHaveBeenNthCalledWith(1, "x", "a", 0, arr);
      expect(fn).toHaveBeenNthCalledWith(2, "x", "b", 1, arr);
    });
  });

  describe("objects", () => {
    test("iterates over own values with the key as second argument", () => {
      const obj = { a: 1, b: 2 };
      const res = reduce(obj, (acc, value, key) => { acc[value] = key; return acc; }, {});
      expect(res).toEqual({ 1: "a", 2: "b" });
    });
    test("sums object values", () => {
      expect(reduce({ a: 1, b: 2, c: 3 }, (s, v) => s + v, 0)).toBe(6);
    });
    test("null and undefined collections give the initial value", () => {
      expect(reduce(null, (a, b) => a + b, 5)).toBe(5);
      expect(reduce(undefined, (a, b) => a + b, 5)).toBe(5);
    });
  });

  test("does not mutate the input array", () => {
    const arr = [1, 2, 3];
    reduce(arr, (a, b) => a + b, 0);
    expect(arr).toEqual([1, 2, 3]);
  });
});
