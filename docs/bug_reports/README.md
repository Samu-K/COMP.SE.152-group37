# Bug reports

Found while running the Part 2 unit tests. Each report follows the five lifecycle stages from the test plan (identification, specification, investigation, resolution, information). Severity and priority use the plan's scales. None of the bugs are fixed in `function_library/src/`. The failing tests are kept as evidence.

| ID | Function | Summary | Severity | Priority | Failing tests |
|---|---|---|---|---|---|
| [BUG-01](BUG-01-filter.md) | `filter` | Returns `[[]]` instead of `[]` when nothing matches | Major | FIX | 4 |
| [BUG-02](BUG-02-clamp.md) | `clamp` | Comparisons reversed, in-range numbers return `lower` | Major | FIX | 3 |
| [BUG-03](BUG-03-compact.md) | `compact` | `resIndex` starts at -1, first value lost | Major | FIX | 3 |
| [BUG-04](BUG-04-countBy.md) | `countBy` | Counts start at 0 instead of 1 | Major | FIX | 2 |
| [BUG-05](BUG-05-divide.md) | `divide` | Computes `divisor / divisor`, always 1 | Critical | BLOCKER | 5 |
| [BUG-06](BUG-06-camelCase.md) | `camelCase` | Leading space in result | Minor | FIX | 5 |
| [BUG-07](BUG-07-toString.md) | `toString` | `null`/`undefined` give text, not `''` | Major | FIX | 1 |
| [BUG-08](BUG-08-eq.md) | `eq` | Uses `==` instead of `===` | Major | FIX | 1 |
| [BUG-09](BUG-09-defaultTo.md) | `defaultTo` | `NaN` not replaced by default | Minor | FIX | 1 |

Total: 25 failing tests, 9 bugs. Bugs in `add`, `reduce`, `chunk`, `map` and `capitalize` are not covered yet because those tests are still to be written.
