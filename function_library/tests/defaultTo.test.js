import defaultTo from "../src/defaultTo.js";
import defaultToAny from "../src/defaultToAny.js";

describe("defaultTo: self-designed tests", () => {
  test("returns value when defined", () => {
    expect(defaultTo(1, 10)).toBe(1);
  });
  test("returns default for undefined and null", () => {
    expect(defaultTo(undefined, 10)).toBe(10);
    expect(defaultTo(null, 10)).toBe(10);
  });
  test("keeps falsey but defined values", () => {
    expect(defaultTo(0, 10)).toBe(0);
    expect(defaultTo("", 10)).toBe("");
    expect(defaultTo(false, 10)).toBe(false);
  });
  test("NaN is replaced by the default", () => {
    expect(defaultTo(NaN, 10)).toBe(10);
  });
});

describe("defaultToAny: self-designed tests", () => {
  test("returns first defined value", () => {
    expect(defaultToAny(undefined, null, 3, 4)).toBe(3);
  });
  test("returns value itself when defined", () => {
    expect(defaultToAny(1, 2, 3)).toBe(1);
  });
  test("returns last default when all are nullish", () => {
    expect(defaultToAny(undefined, null, undefined)).toBeUndefined();
  });
});
