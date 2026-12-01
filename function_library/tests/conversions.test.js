import toNumber from "../src/toNumber.js";
import toFinite from "../src/toFinite.js";
import toInteger from "../src/toInteger.js";
import toString from "../src/toString.js";

describe("toNumber: self-designed tests", () => {
  test("numbers are returned as is", () => {
    expect(toNumber(3.2)).toBe(3.2);
    expect(toNumber(-0)).toBe(-0);
  });
  test("numeric strings are parsed, whitespace trimmed", () => {
    expect(toNumber("3.2")).toBe(3.2);
    expect(toNumber("  42  ")).toBe(42);
  });
  test("binary and octal strings", () => {
    expect(toNumber("0b101")).toBe(5);
    expect(toNumber("0o17")).toBe(15);
  });
  test("signed hex strings are NaN", () => {
    expect(toNumber("-0x1a")).toBeNaN();
  });
  test("unparseable input is NaN, symbol is NaN", () => {
    expect(toNumber("abc")).toBeNaN();
    expect(toNumber(Symbol("s"))).toBeNaN();
  });
  test("null, undefined, booleans", () => {
    expect(toNumber(null)).toBe(0);
    expect(toNumber(undefined)).toBeNaN();
    expect(toNumber(true)).toBe(1);
  });
  test("objects use valueOf", () => {
    expect(toNumber({ valueOf: () => 7 })).toBe(7);
    expect(toNumber(new Number(5))).toBe(5);
  });
  test("Infinity stays Infinity", () => {
    expect(toNumber(Infinity)).toBe(Infinity);
  });
});

describe("toFinite: self-designed tests", () => {
  test("finite numbers are unchanged", () => {
    expect(toFinite(3.2)).toBe(3.2);
  });
  test("Infinity becomes MAX_VALUE", () => {
    expect(toFinite(Infinity)).toBe(Number.MAX_VALUE);
    expect(toFinite(-Infinity)).toBe(-Number.MAX_VALUE);
  });
  test("strings are converted", () => {
    expect(toFinite("3.2")).toBe(3.2);
  });
  test("NaN-like values become 0", () => {
    expect(toFinite(NaN)).toBe(0);
    expect(toFinite("abc")).toBe(0);
    expect(toFinite(undefined)).toBe(0);
  });
  test("-0 is preserved", () => {
    expect(Object.is(toFinite(-0), -0)).toBe(true);
  });
});

describe("toInteger: self-designed tests", () => {
  test("truncates towards zero", () => {
    expect(toInteger(3.8)).toBe(3);
    expect(toInteger(-3.8)).toBe(-3);
  });
  test("converts strings", () => {
    expect(toInteger("3.2")).toBe(3);
  });
  test("Infinity becomes MAX_VALUE", () => {
    expect(toInteger(Infinity)).toBe(Number.MAX_VALUE);
  });
  test("invalid input becomes 0", () => {
    expect(toInteger("abc")).toBe(0);
    expect(toInteger(null)).toBe(0);
  });
});

describe("toString: self-designed tests", () => {
  test("strings are returned as is", () => {
    expect(toString("abc")).toBe("abc");
  });
  test("numbers", () => {
    expect(toString(123)).toBe("123");
  });
  test("-0 keeps its sign", () => {
    expect(toString(-0)).toBe("-0");
  });
  test("arrays are joined, nested arrays converted", () => {
    expect(toString([1, 2, 3])).toBe("1,2,3");
    expect(toString([1, [2, 3]])).toBe("1,2,3");
  });
  test("null and undefined inside arrays are empty", () => {
    expect(toString([1, null, 3])).toBe("1,,3");
  });
  test("symbols", () => {
    expect(toString(Symbol("x"))).toBe("Symbol(x)");
  });
  test("null and undefined give empty string", () => {
    expect(toString(null)).toBe("");
    expect(toString(undefined)).toBe("");
  });
});
