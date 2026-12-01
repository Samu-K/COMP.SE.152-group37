import drop from "../src/drop.js";

describe("drop: self-designed tests", () => {
  test("drops one element by default", () => {
    expect(drop([1, 2, 3])).toEqual([2, 3]);
  });
  test("drops n elements", () => {
    expect(drop([1, 2, 3], 2)).toEqual([3]);
  });
  test("n larger than length gives empty array", () => {
    expect(drop([1, 2, 3], 5)).toEqual([]);
  });
  test("n of 0 returns all elements", () => {
    expect(drop([1, 2, 3], 0)).toEqual([1, 2, 3]);
  });
  test("negative n returns all elements", () => {
    expect(drop([1, 2, 3], -1)).toEqual([1, 2, 3]);
  });
  test("null and empty input give empty array", () => {
    expect(drop(null)).toEqual([]);
    expect(drop([])).toEqual([]);
  });
});
