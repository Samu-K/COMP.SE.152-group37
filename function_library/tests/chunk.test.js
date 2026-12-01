import chunk from "../src/chunk.js";

describe("chunk: self-designed tests", () => {
  const items = [1, 2, 3, 4, 5, 6, 7];

  describe("E2E-2: paging", () => {
    test("splits into pages of the given size", () => {
      expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
    });
    test("last page holds the remainder", () => {
      expect(chunk(items, 3)).toEqual([[1, 2, 3], [4, 5, 6], [7]]);
    });
    test("page size larger than the list gives one page", () => {
      expect(chunk([1, 2], 10)).toEqual([[1, 2]]);
    });
    test("page size equal to the list length gives one page", () => {
      expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
    });
    test("page size 1 gives single item pages", () => {
      expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
    });
    test("page count for 0, 1, 9, 10, 11 and 25 products with size 10", () => {
      const pages = (n) => chunk(Array.from({ length: n }, (_, i) => i), 10).length;
      expect([0, 1, 9, 10, 11, 25].map(pages)).toEqual([0, 1, 1, 1, 2, 3]);
    });
  });

  describe("size handling", () => {
    test("default size is 1", () => {
      expect(chunk([1, 2])).toEqual([[1], [2]]);
    });
    test("size 0 gives empty array", () => {
      expect(chunk([1, 2, 3], 0)).toEqual([]);
    });
    test("negative size gives empty array", () => {
      expect(chunk([1, 2, 3], -2)).toEqual([]);
    });
    test("fractional size is truncated", () => {
      expect(chunk([1, 2, 3, 4], 2.9)).toEqual([[1, 2], [3, 4]]);
    });
    test("non numeric size gives empty array", () => {
      expect(chunk([1, 2, 3], "abc")).toEqual([]);
    });
  });

  describe("input handling", () => {
    test("empty array gives empty array", () => {
      expect(chunk([], 2)).toEqual([]);
    });
    test("null and undefined give empty array", () => {
      expect(chunk(null, 2)).toEqual([]);
      expect(chunk(undefined, 2)).toEqual([]);
    });
    test("does not mutate the input", () => {
      const input = [1, 2, 3];
      chunk(input, 2);
      expect(input).toEqual([1, 2, 3]);
    });
    test("chunks are new arrays, not views of the input", () => {
      const input = [1, 2];
      const [first] = chunk(input, 2);
      expect(first).not.toBe(input);
    });
    test("no elements are lost or duplicated", () => {
      expect(chunk(items, 4).flat()).toEqual(items);
    });
  });
});
