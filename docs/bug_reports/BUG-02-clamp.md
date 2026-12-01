# BUG-02: `clamp` returns the lower bound for any number in range, and ignores the upper bound

| Field | Value |
|---|---|
| Function | `clamp` (`src/clamp.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/clamp.test.js` (3 failing tests) |

## 1. Identification
`clamp(5, 1, 10)` returns `1` instead of `5`, and `clamp(15, 1, 10)` returns `1` instead of `10`.

## 2. Specification
- Expected (JSDoc: "Clamps `number` within the inclusive `lower` and `upper` bounds"): `clamp(5, 1, 10) = 5`, `clamp(15, 1, 10) = 10`, `clamp(10, 1, 10) = 10`.
- Actual: `1`, `1`, `1`.
- Failing tests: `number inside range is unchanged`, `number above upper is lowered to upper`, `bounds are inclusive`.
- Passing: values below `lower` are returned correctly only by accident (`clamp(-5, -1, 10)` gives `-1`).

## 3. Investigation
The comparisons are reversed: `number >= upper ? number : upper` followed by `number <= lower ? number : lower`. These force the result to at least `upper`, then at most `lower`, so for `lower < upper` the result is always `lower`. They should be `number <= upper ? number : upper` and `number >= lower ? number : lower`.

## 4. Resolution
Fixed. Change made: swap the two comparison operators.

## 5. Information
Any use of `clamp` for limiting quantities or page numbers would be wrong.
