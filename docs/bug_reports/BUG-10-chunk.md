# BUG-10: `chunk` writes every chunk to index 0, so only the last chunk is kept

| Field | Value |
|---|---|
| Function | `chunk` (`src/chunk.js`) |
| Severity | Critical |
| Priority | BLOCKER |
| Status | Fixed in source, regression tests pass |
| Found by | `tests/chunk.test.js` (6 failing tests), `tests/chunk.isolated.test.js` (1 failing test) |
| Related scenario | E2E-2 (paging) |

## 1. Identification
`chunk` returns a sparse array that contains only the last chunk, followed by empty slots.

## 2. Specification
- Expected (JSDoc: "Creates an array of elements split into groups the length of `size`"): `chunk([1, 2, 3, 4], 2)` gives `[[1, 2], [3, 4]]`.
- Actual: `[[3, 4], <empty>]` (`JSON.stringify` shows `[[3,4],null]`).
- `chunk([1,2,3,4,5,6,7], 3)` gives `[[7], <2 empty>]`, expected `[[1,2,3],[4,5,6],[7]]`.
- `chunk([1,2,3], 1)` gives `[[3], <2 empty>]`.
- Failing tests: `splits into pages of the given size`, `last page holds the remainder`, `page size 1 gives single item pages`, `default size is 1`, `fractional size is truncated`, `no elements are lost or duplicated`, and the isolated test `puts the slice results into the result in order`.
- The isolated test fails with `slice` mocked, so the fault is in `chunk.js` itself and not in `slice` or `toInteger`.
- Cases that pass only by accident: a single chunk (size at least the array length), and empty input.

## 3. Investigation
The loop body is `result[resIndex] = slice(array, index, (index += size))`. `resIndex` is declared and used as the write position but is never incremented (the original form is `result[resIndex++] = ...`). Every chunk overwrites index 0. The result array was pre-sized with `new Array(Math.ceil(length / size))`, so the remaining slots stay empty and the array length is right, which hides the problem from a length check.

## 4. Resolution
Fixed. Change made: `result[resIndex++] = slice(array, index, (index += size))`.

## 5. Information
Critical for E2E-2: paging would show only the last page's products on the first page and blank pages after it, so most of the catalogue becomes unreachable. Page counts computed from `chunk(...).length` stay correct, which makes the fault easy to miss without checking contents.
