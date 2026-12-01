# BUG-03: `compact` drops the first value and writes to index `-1`

| Field | Value |
|---|---|
| Function | `compact` (`src/compact.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/compact.test.js` (3 failing tests) |

## 1. Identification
The first truthy value is missing from the result, and the returned array has a stray property `"-1"`.

## 2. Specification
- Expected (JSDoc example): `compact([0, 1, false, 2, '', 3])` gives `[1, 2, 3]`.
- Actual: `[2, 3]`, with the `1` stored as `result["-1"]` (`Object.keys` gives `['0', '-1']`).
- `compact([0, 1, 2]).length` is `1`, expected `2`.
- Failing tests: `removes all falsey values`, `keeps truthy values in order`, `result is a plain array with correct length`.

## 3. Investigation
`let resIndex = -1` combined with `result[resIndex++] = value` writes the first value to index `-1` (a normal property, not an array element) and then to `0`, `1`, ... shifting everything wrong. `resIndex` must start at `0`.

## 4. Resolution
Fixed. Change made: `let resIndex = 0`.

## 5. Information
Silent data loss: the first valid element always disappears and no error is thrown.
