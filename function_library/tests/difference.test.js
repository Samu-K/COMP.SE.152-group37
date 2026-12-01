import difference from "../src/difference.js";

describe("difference: self-designed tests", () => {
  test("removes values found in other arrays", () => {
    expect(difference([2, 1], [2, 3])).toEqual([1]);
  });
  test("multiple exclusion arrays", () => {
    expect(difference([1, 2, 3, 4], [1], [4])).toEqual([2, 3]);
  });
  test("keeps order and duplicates of the first array", () => {
    expect(difference([3, 1, 3, 2], [2])).toEqual([3, 1, 3]);
  });
  test("non array first argument gives empty array", () => {
    expect(difference(null, [1])).toEqual([]);
    expect(difference("abc", [1])).toEqual([]);
  });
  test("NaN is compared with SameValueZero", () => {
    expect(difference([NaN, 1], [NaN])).toEqual([1]);
  });
  test("non array exclusion values are ignored", () => {
    expect(difference([1, 2], 1)).toEqual([1, 2]);
  });
});
