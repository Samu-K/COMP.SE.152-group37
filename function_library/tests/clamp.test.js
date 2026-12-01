import clamp from "../src/clamp.js";

describe("clamp: self-designed tests", () => {
  test("number inside range is unchanged", () => {
    expect(clamp(5, 1, 10)).toBe(5);
  });
  test("number below lower is raised to lower", () => {
    expect(clamp(-5, -1, 10)).toBe(-1);
  });
  test("number above upper is lowered to upper", () => {
    expect(clamp(15, 1, 10)).toBe(10);
  });
  test("bounds are inclusive", () => {
    expect(clamp(1, 1, 10)).toBe(1);
    expect(clamp(10, 1, 10)).toBe(10);
  });
  test("NaN number stays NaN", () => {
    expect(clamp(NaN, 1, 10)).toBeNaN();
  });
});
