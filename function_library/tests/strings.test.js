import camelCase from "../src/camelCase.js";
import upperFirst from "../src/upperFirst.js";
import words from "../src/words.js";

describe("camelCase: self-designed tests", () => {
  test("space separated", () => {
    expect(camelCase("Foo Bar")).toBe("fooBar");
  });
  test("dashes and underscores", () => {
    expect(camelCase("--foo-bar--")).toBe("fooBar");
    expect(camelCase("__FOO_BAR__")).toBe("fooBar");
  });
  test("apostrophes are removed", () => {
    expect(camelCase("don't stop")).toBe("dontStop");
  });
  test("no leading whitespace in result", () => {
    expect(camelCase("a b").startsWith(" ")).toBe(false);
  });
  test("empty and nullish input give empty string", () => {
    expect(camelCase("")).toBe("");
    expect(camelCase(null)).toBe("");
  });
});

describe("upperFirst: self-designed tests", () => {
  test("uppercases first character only", () => {
    expect(upperFirst("fred")).toBe("Fred");
    expect(upperFirst("fRED")).toBe("FRED");
  });
  test("already uppercase", () => {
    expect(upperFirst("FRED")).toBe("FRED");
  });
  test("empty string", () => {
    expect(upperFirst("")).toBe("");
  });
  test("non letter first character", () => {
    expect(upperFirst("1abc")).toBe("1abc");
  });
});

describe("words: self-designed tests", () => {
  test("splits on spaces and punctuation", () => {
    expect(words("fred, barney, & pebbles")).toEqual(["fred", "barney", "pebbles"]);
  });
  test("custom pattern", () => {
    expect(words("fred, barney, & pebbles", /[^, ]+/g)).toEqual(["fred", "barney", "&", "pebbles"]);
  });
  test("splits camelCase", () => {
    expect(words("fooBar")).toEqual(["foo", "Bar"]);
  });
  test("no words gives empty array", () => {
    expect(words("")).toEqual([]);
    expect(words("---")).toEqual([]);
  });
});
