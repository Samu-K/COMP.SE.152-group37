/**
 * ISOLATED tests for `capitalize`: `upperFirst` and `toString` are mocked.
 * capitalize.test.js uses the real dependencies.
 */
import { jest } from "@jest/globals";

const toStringMock = jest.fn((v) => `${v}`);
const upperFirstMock = jest.fn((s) => `UF(${s})`);

jest.unstable_mockModule("../src/toString.js", () => ({ default: toStringMock }));
jest.unstable_mockModule("../src/upperFirst.js", () => ({ default: upperFirstMock }));

const { default: capitalize } = await import("../src/capitalize.js");

describe("capitalize: isolated tests (toString and upperFirst mocked)", () => {
  beforeEach(() => {
    toStringMock.mockClear();
    upperFirstMock.mockClear();
  });

  test("converts the input with toString", () => {
    capitalize(5);
    expect(toStringMock).toHaveBeenCalledWith(5);
  });

  test("lowercases before handing the string to upperFirst", () => {
    expect(capitalize("HELLO")).toBe("UF(hello)");
    expect(upperFirstMock).toHaveBeenCalledWith("hello");
  });
});
