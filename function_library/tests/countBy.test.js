import countBy from "../src/countBy.js";

describe("countBy: self-designed tests", () => {
  test("counts by function result", () => {
    expect(countBy([6.1, 4.2, 6.3], Math.floor)).toEqual({ 4: 1, 6: 2 });
  });
  test("counts by string property", () => {
    const users = [{ t: "a" }, { t: "b" }, { t: "a" }];
    expect(countBy(users, (u) => u.t)).toEqual({ a: 2, b: 1 });
  });
  test("empty collection gives empty object", () => {
    expect(countBy([], (x) => x)).toEqual({});
  });
});
