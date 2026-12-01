import divide from "../src/divide.js";

describe("divide: self-designed tests", () => {
  test("divides two numbers", () => {
    expect(divide(6, 4)).toBe(1.5);
  });
  test("divides negative numbers", () => {
    expect(divide(-9, 3)).toBe(-3);
  });
  test("dividing by one returns dividend", () => {
    expect(divide(7, 1)).toBe(7);
  });
  test("division by zero is Infinity", () => {
    expect(divide(1, 0)).toBe(Infinity);
  });
  test("result depends on the dividend", () => {
    expect(divide(10, 2)).not.toBe(divide(20, 2));
  });
});
