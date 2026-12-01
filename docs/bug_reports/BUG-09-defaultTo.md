# BUG-09: `defaultTo` does not replace `NaN`

| Field | Value |
|---|---|
| Function | `defaultTo` (`src/defaultTo.js`), also affects `defaultToAny` |
| Severity | Minor |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/defaultTo.test.js` (1 failing test) |

## 1. Identification
`defaultTo(NaN, 10)` returns `NaN`.

## 2. Specification
- Expected (JSDoc: "The `defaultValue` is returned if `value` is `NaN`, `null`, or `undefined`"): `10`.
- Actual: `NaN`.

## 3. Investigation
The check is `value == null`, which covers `null` and `undefined` only. `NaN` needs `value !== value` (or `Number.isNaN`).

## 4. Resolution
Fixed. Change made: `value == null || value !== value ? defaultValue : value`.

## 5. Information
Low impact on its own. A `NaN` from a failed conversion would not be caught by the default.
