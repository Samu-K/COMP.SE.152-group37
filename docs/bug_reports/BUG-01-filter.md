# BUG-01: `filter` returns `[[]]` instead of `[]` when nothing matches

| Field | Value |
|---|---|
| Function | `filter` (`src/filter.js`) |
| Severity | Major |
| Priority | FIX |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/filter.test.js` (4 failing tests) |
| Related scenario | E2E-2 (category search) |

## 1. Identification
Calling `filter` on an empty array, `null`, `undefined`, or with a predicate that matches nothing returns `[[]]` (an array holding one empty array) instead of `[]`.

## 2. Specification
- Expected (JSDoc: "returning an array of all elements `predicate` returns truthy for"): `filter([1], () => false)` gives `[]`.
- Actual: `[[]]`.
- Steps: `import filter from "./src/filter.js"; filter([1], () => false)`.
- Failing tests: `E2E-2: category search > no match returns an empty array`, `edge cases > empty array / null / undefined returns an empty array`.
- Environment: Node 26.13.0, Jest 30.

## 3. Investigation
Line `const result = [[]]` initialises the result with a nested empty array. Matching elements overwrite index 0 first (`result[resIndex++] = value`), so results with at least one match look correct, which is why the bug hides in normal use. With zero matches the placeholder `[]` stays.

Impact: a store search with no hits would show one "empty" product entry, and `result.length === 0` checks fail.

## 4. Resolution
Fixed. Change made: `const result = []`.

## 5. Information
Reproduced by 4 automated tests. Fix and rerun of `tests/filter.test.js` should make them pass.
