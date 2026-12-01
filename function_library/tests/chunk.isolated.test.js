/**
 * ISOLATED tests for `chunk`: its src dependencies (`slice`, `toInteger`) are
 * replaced with mocks, so only the logic of chunk.js is under test.
 * The other file, chunk.test.js, uses the real dependencies.
 */
import { jest } from "@jest/globals";

const sliceMock = jest.fn((arr, start, end) => `slice(${start},${end})`);
const toIntegerMock = jest.fn((n) => Math.trunc(n));

jest.unstable_mockModule("../src/slice.js", () => ({ default: sliceMock }));
jest.unstable_mockModule("../src/toInteger.js", () => ({ default: toIntegerMock }));

const { default: chunk } = await import("../src/chunk.js");

describe("chunk: isolated tests (slice and toInteger mocked)", () => {
  beforeEach(() => {
    sliceMock.mockClear();
    toIntegerMock.mockClear();
  });

  test("converts size with toInteger", () => {
    chunk([1, 2, 3, 4], 2);
    expect(toIntegerMock).toHaveBeenCalledWith(2);
  });

  test("calls slice once per chunk with the right bounds", () => {
    const arr = [1, 2, 3, 4, 5];
    chunk(arr, 2);
    expect(sliceMock.mock.calls).toEqual([
      [arr, 0, 2],
      [arr, 2, 4],
      [arr, 4, 6],
    ]);
  });

  test("puts the slice results into the result in order", () => {
    expect(chunk([1, 2, 3, 4], 2)).toEqual(["slice(0,2)", "slice(2,4)"]);
  });

  test("does not call slice for empty input or size below 1", () => {
    chunk([], 2);
    chunk([1], 0);
    expect(sliceMock).not.toHaveBeenCalled();
  });
});
