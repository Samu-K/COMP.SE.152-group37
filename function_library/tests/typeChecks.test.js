import isArrayLikeObject from "../src/isArrayLikeObject.js";
import isBoolean from "../src/isBoolean.js";
import isDate from "../src/isDate.js";
import isObject from "../src/isObject.js";

describe("isObject: self-designed tests", () => {
  test.each([[{}], [[]], [() => {}], [new Date()], [/x/]])("true for %p", (v) => {
    expect(isObject(v)).toBe(true);
  });
  test.each([[null], [undefined], [1], ["a"], [true], [Symbol("s")]])("false for %p", (v) => {
    expect(isObject(v)).toBe(false);
  });
});

describe("isBoolean: self-designed tests", () => {
  test("true for true and false", () => {
    expect(isBoolean(true)).toBe(true);
    expect(isBoolean(false)).toBe(true);
  });
  test("true for Boolean objects", () => {
    expect(isBoolean(new Boolean(false))).toBe(true);
  });
  test.each([[null], [undefined], [0], [1], [""], ["true"], [{}], [[]]])("false for %p", (v) => {
    expect(isBoolean(v)).toBe(false);
  });
});

describe("isDate: self-designed tests", () => {
  test("true for Date objects", () => {
    expect(isDate(new Date())).toBe(true);
  });
  test("true for invalid Date", () => {
    expect(isDate(new Date("nope"))).toBe(true);
  });
  test.each([["2024-01-01"], [1700000000000], [null], [undefined], [{}]])("false for %p", (v) => {
    expect(isDate(v)).toBe(false);
  });
});

describe("isArrayLikeObject: self-designed tests", () => {
  test("true for arrays and arguments", () => {
    expect(isArrayLikeObject([1, 2])).toBe(true);
    expect(isArrayLikeObject((function () { return arguments; })(1))).toBe(true);
  });
  test("true for array-like objects", () => {
    expect(isArrayLikeObject({ length: 1, 0: "a" })).toBe(true);
  });
  test("false for strings (not object-like)", () => {
    expect(isArrayLikeObject("abc")).toBe(false);
  });
  test("false for functions, null and plain objects", () => {
    expect(isArrayLikeObject(() => {})).toBe(false);
    expect(isArrayLikeObject(null)).toBe(false);
    expect(isArrayLikeObject({})).toBe(false);
  });
});
