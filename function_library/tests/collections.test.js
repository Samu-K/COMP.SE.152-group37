import { jest } from "@jest/globals";
import at from "../src/at.js";
import castArray from "../src/castArray.js";
import keys from "../src/keys.js";
import memoize from "../src/memoize.js";

describe("at: self-designed tests", () => {
  const object = { a: [{ b: { c: 3 } }, 4] };
  test("picks values by paths", () => {
    expect(at(object, ["a[0].b.c", "a[1]"])).toEqual([3, 4]);
  });
  test("paths as separate arguments", () => {
    expect(at(object, "a[1]", "a[0].b.c")).toEqual([4, 3]);
  });
  test("array indexes", () => {
    expect(at(["a", "b", "c"], 0, 2)).toEqual(["a", "c"]);
  });
  test("missing path gives undefined", () => {
    expect(at(object, "x.y")).toEqual([undefined]);
  });
});

describe("castArray: self-designed tests", () => {
  test("wraps non arrays", () => {
    expect(castArray(1)).toEqual([1]);
    expect(castArray("a")).toEqual(["a"]);
    expect(castArray(null)).toEqual([null]);
  });
  test("returns arrays as the same reference", () => {
    const a = [1, 2];
    expect(castArray(a)).toBe(a);
  });
  test("no arguments gives [undefined]", () => {
    expect(castArray()).toEqual([undefined]);
  });
});

describe("keys: self-designed tests", () => {
  test("own enumerable keys of object", () => {
    expect(keys({ a: 1, b: 2 })).toEqual(["a", "b"]);
  });
  test("inherited keys are skipped", () => {
    const o = Object.create({ inherited: 1 });
    o.own = 2;
    expect(keys(o)).toEqual(["own"]);
  });
  test("array indexes as strings", () => {
    expect(keys([1, 2])).toEqual(["0", "1"]);
  });
  test("string indexes", () => {
    expect(keys("hi")).toEqual(["0", "1"]);
  });
  test("null and undefined give empty array", () => {
    expect(keys(null)).toEqual([]);
    expect(keys(undefined)).toEqual([]);
  });
});

describe("memoize: self-designed tests", () => {
  test("calls function once per key", () => {
    const fn = jest.fn((x) => x * 2);
    const m = memoize(fn);
    expect(m(2)).toBe(4);
    expect(m(2)).toBe(4);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  test("different arguments are computed separately", () => {
    const fn = jest.fn((x) => x + 1);
    const m = memoize(fn);
    m(1); m(2);
    expect(fn).toHaveBeenCalledTimes(2);
  });
  test("uses the first argument as key by default", () => {
    const fn = jest.fn((a, b) => a + b);
    const m = memoize(fn);
    m(1, 2);
    expect(m(1, 5)).toBe(3);
  });
  test("resolver builds the key", () => {
    const fn = jest.fn((a, b) => a + b);
    const m = memoize(fn, (a, b) => `${a}-${b}`);
    m(1, 2);
    expect(m(1, 5)).toBe(6);
  });
  test("cache is exposed", () => {
    const m = memoize((x) => x);
    m("k");
    expect(m.cache.has("k")).toBe(true);
  });
  test("throws TypeError for non functions", () => {
    expect(() => memoize("x")).toThrow(TypeError);
    expect(() => memoize(() => {}, "x")).toThrow(TypeError);
  });
  test("caches undefined results", () => {
    const fn = jest.fn(() => undefined);
    const m = memoize(fn);
    m(1); m(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
