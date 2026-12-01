/**
 * PLAN-BASED test suite for `add` (test cases TC-1 to TC-6 from the Part 1
 * test plan, section 4.2.1).
 *
 * Deviations from the plan text, to be mentioned in the report:
 *  - TC-2: 1/2 + 2/3 is not exactly 7/6 in floating point, so the comparison
 *    uses toBeCloseTo instead of exact equality.
 *  - TC-5: the plan says "a=4.5; result 5.5", which is a typo. The input is
 *    a = 5.4, so a must still be 5.4 and the result is 6.4.
 */
import add from "../src/add.js";

describe("add: plan-based tests from phase 1", () => {
  test("TC-1: two negative numbers can be added", () => {
    expect(add(-3.0, -3.5)).toBe(-6.5);
  });

  test("TC-2: fractions are handled correctly", () => {
    expect(add(1 / 2, 2 / 3)).toBeCloseTo(7 / 6, 10);
  });

  test("TC-3: mix of positive and negative", () => {
    expect(add(-1, 2)).toBe(1);
  });

  test("TC-4: sum of zero", () => {
    expect(add(-2, 2)).toBe(0);
  });

  test("TC-5: inputs are not changed", () => {
    const a = 5.4;
    const result = add(a, 1);
    expect(a).toBe(5.4);
    expect(result).toBeCloseTo(6.4, 10);
  });

  test("TC-6: adding zero changes nothing", () => {
    expect(add(2, 0)).toBe(2);
  });
});
