# BUG-04: `countBy` counts one too few for every key

| Field | Value |
|---|---|
| Function | `countBy` (`src/countBy.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/countBy.test.js` (2 failing tests) |

## 1. Identification
Counts are lower by one for every key.

## 2. Specification
- Expected (JSDoc: value is "the number of times the key was returned by `iteratee`"): `countBy([6.1, 4.2, 6.3], Math.floor)` gives `{ 4: 1, 6: 2 }`.
- Actual: `{ 4: 0, 6: 1 }`.
- Also `countBy([{t:'a'},{t:'b'},{t:'a'}], u => u.t)` gives `{a: 1, b: 0}` instead of `{a: 2, b: 1}`.

## 3. Investigation
When a key is first seen the code calls `baseAssignValue(result, key, 0)` which starts the counter at `0` instead of `1`. Later occurrences increment it correctly.

## 4. Resolution
Fixed. Change made: initialise with `1`.

## 5. Information
A key seen exactly once reports `0`, so it looks like it never occurred.
