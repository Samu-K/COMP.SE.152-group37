# BUG-08: `eq` uses loose equality (`==`) instead of SameValueZero

| Field | Value |
|---|---|
| Function | `eq` (`src/eq.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/eq.test.js` (1 failing test) |

## 1. Identification
`eq("1", 1)` returns `true`.

## 2. Specification
- Expected (JSDoc: "Performs a SameValueZero comparison"): `eq("1", 1)`, `eq(null, undefined)` and `eq(0, false)` are all `false`.
- Actual: `true` for all three.

## 3. Investigation
The implementation is `value == other || (value !== value && other !== other)`. `==` applies type coercion. It must be `===`. The NaN branch is correct.

## 4. Resolution
Fixed. Change made: `value === other`.

## 5. Information
Other functions that rely on `eq` could treat different values as the same.
