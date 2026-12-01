# BUG-05: `divide` always returns 1 (divides divisor by itself)

| Field | Value |
|---|---|
| Function | `divide` (`src/divide.js`) |
| Severity | Critical |
| Priority | BLOCKER |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/divide.test.js` (5 failing tests) |

## 1. Identification
`divide(6, 4)` returns `1`.

## 2. Specification
- Expected (JSDoc example): `divide(6, 4)` gives `1.5`; `divide(-9, 3)` gives `-3`; `divide(1, 0)` gives `Infinity`.
- Actual: `1`, `1`, `NaN`.
- Failing tests: all five, including `result depends on the dividend`.

## 3. Investigation
The callback passed to `createMathOperation` is `(dividend, divisor) => divisor / divisor`. The dividend is never used. Any non-zero divisor gives `1`, and a zero divisor gives `NaN` (0/0).

## 4. Resolution
Fixed. Change made: `dividend / divisor`.

## 5. Information
Critical because the function never works for its single purpose, and the wrong value looks plausible (`1`), so it is easy to miss.
