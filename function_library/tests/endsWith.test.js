import endsWith from "../src/endsWith.js";

describe("endsWith: self-designed tests", () => {
  test("true when string ends with target", () => {
    expect(endsWith("abc", "c")).toBe(true);
  });
  test("false when it does not", () => {
    expect(endsWith("abc", "b")).toBe(false);
  });
  test("position limits the search", () => {
    expect(endsWith("abc", "b", 2)).toBe(true);
    expect(endsWith("abc", "c", 2)).toBe(false);
  });
  test("position over length is clamped", () => {
    expect(endsWith("abc", "c", 10)).toBe(true);
  });
  test("negative or NaN position is treated as 0", () => {
    expect(endsWith("abc", "c", -1)).toBe(false);
    expect(endsWith("abc", "", NaN)).toBe(true);
  });
  test("target longer than string is false", () => {
    expect(endsWith("a", "abc")).toBe(false);
  });
  test("empty target is always true", () => {
    expect(endsWith("abc", "")).toBe(true);
  });
});
