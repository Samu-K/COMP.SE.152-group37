# BUG-07: `toString(null)` and `toString(undefined)` return text instead of an empty string

| Field | Value |
|---|---|
| Function | `toString` (`src/toString.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/conversions.test.js` (1 failing test) |

## 1. Identification
`toString(null)` returns `"null"`, `toString(undefined)` returns `"undefined"`.

## 2. Specification
- Expected (JSDoc: "An empty string is returned for `null` and `undefined` values", example `toString(null) // => ''`): `''`.
- Actual: `"null"` (the test stops at the first assertion).

## 3. Investigation
There is no early return for nullish values. They fall to the template literal `${value}`. Note the array branch already treats `null` items as empty (`[1, null, 3]` gives `"1,,3"`), so the behaviour is inconsistent. `camelCase(null)` also depends on this function.

## 4. Resolution
Fixed. Change made: `if (value == null) return ''` at the top.

## 5. Information
Visible text such as "null" could end up in a user interface.
