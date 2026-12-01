import eq from "../src/eq.js";

describe("eq: self-designed tests", () => {
  test("same primitive values are equal", () => {
    expect(eq(1, 1)).toBe(true);
    expect(eq("a", "a")).toBe(true);
  });
  test("different values are not equal", () => {
    expect(eq(1, 2)).toBe(false);
    expect(eq("a", "b")).toBe(false);
  });
  test("NaN equals NaN", () => {
    expect(eq(NaN, NaN)).toBe(true);
  });
  test("same object reference is equal, equal-looking objects are not", () => {
    const o = { a: 1 };
    expect(eq(o, o)).toBe(true);
    expect(eq(o, { a: 1 })).toBe(false);
  });
  test("strict comparison: no type coercion", () => {
    expect(eq("1", 1)).toBe(false);
    expect(eq(null, undefined)).toBe(false);
    expect(eq(0, false)).toBe(false);
  });
});
