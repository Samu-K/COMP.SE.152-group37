# BUG-06: `camelCase` result starts with a space

| Field | Value |
|---|---|
| Function | `camelCase` (`src/camelCase.js`) |
| Severity | Minor |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/strings.test.js` (5 failing tests) |

## 1. Identification
`camelCase('Foo Bar')` returns `" fooBar"`.

## 2. Specification
- Expected (JSDoc): `'fooBar'`; same for `'--foo-bar--'` and `'__FOO_BAR__'`. `camelCase('')` should be `''`.
- Actual: `" fooBar"`, and `" "` for empty input.

## 3. Investigation
The `reduce` over the words is started with the accumulator `' '` (a space) instead of `''`, so every result gets a leading space. Word splitting and casing are correct.

## 4. Resolution
Fixed. Change made: initial value `''`.

## 5. Information
Using the result as an identifier or object key would fail on lookups.
