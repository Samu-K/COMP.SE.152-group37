import capitalize from "../src/capitalize.js";

describe("capitalize: self-designed tests", () => {
  test("first letter upper, rest lower", () => {
    expect(capitalize("FRED")).toBe("Fred");
    expect(capitalize("fred")).toBe("Fred");
    expect(capitalize("fReD")).toBe("Fred");
  });
  test("only the first character is uppercased in a sentence", () => {
    expect(capitalize("hello WORLD")).toBe("Hello world");
  });
  test("empty string stays empty", () => {
    expect(capitalize("")).toBe("");
  });
  test("non letter first character is kept", () => {
    expect(capitalize("1ABC")).toBe("1abc");
  });
  test("Finnish characters", () => {
    expect(capitalize("äITI")).toBe("Äiti");
  });
  test("null and undefined give empty string", () => {
    expect(capitalize(null)).toBe("");
    expect(capitalize(undefined)).toBe("");
  });
  test("numbers are converted to strings", () => {
    expect(capitalize(123)).toBe("123");
  });
});
