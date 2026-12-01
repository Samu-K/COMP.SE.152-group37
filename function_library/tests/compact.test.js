import compact from "../src/compact.js";

describe("compact: self-designed tests", () => {
  test("removes all falsey values", () => {
    expect(compact([0, 1, false, 2, "", 3, null, undefined, NaN])).toEqual([1, 2, 3]);
  });
  test("keeps truthy values in order", () => {
    expect(compact(["a", 1, true, {}])).toEqual(["a", 1, true, {}]);
  });
  test("empty array gives empty array", () => {
    expect(compact([])).toEqual([]);
  });
  test("result is a plain array with correct length", () => {
    expect(compact([0, 1, 2])).toHaveLength(2);
  });
});
