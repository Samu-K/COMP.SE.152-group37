[![Coverage Status](https://coveralls.io/repos/github/Samu-K/COMP.SE.152-group37/badge.svg?branch=main)](https://coveralls.io/github/Samu-K/COMP.SE.152-group37?branch=main)

# COMP.SE.152 group 37: software testing assignment

Unit tests and a CI pipeline for a JavaScript utility library (`function_library/`, a Lodash-style set of functions). The tests are written with Jest, run on every push by GitHub Actions, and coverage is reported to Coveralls.

## Repository layout

| Path | Contents |
|---|---|
| `function_library/src/` | The library under test. `src/.internal/` holds helpers that are assumed correct and are not measured for coverage |
| `function_library/tests/` | Jest test files (`*.test.js`) |
| `.github/workflows/node.js.yml` | CI workflow |

## Requirements

- Node.js 26.13.0 (the version used in CI). Other recent Node versions with ES module support should also work.
- npm

## Running the tests locally

```sh
cd function_library
npm ci
npm test
```

`npm test` runs Jest with coverage and the jest-junit reporter. Under the hood it is:

```sh
node --experimental-vm-modules node_modules/jest/bin/jest.js --coverage --reporters=default --reporters=jest-junit
```

The `--experimental-vm-modules` flag is needed because the library uses ES modules (`"type": "module"`).

### Output

- Test results and a coverage table are printed to the console.
- `function_library/coverage/lcov.info` and `function_library/coverage/lcov-report/index.html` hold the coverage report (open the HTML file in a browser).
- `function_library/junit.xml` holds the JUnit results used by CI.

`coverage/` and `junit.xml` are generated and not committed.

### Running a single test file

```sh
cd function_library
node --experimental-vm-modules node_modules/jest/bin/jest.js --coverage=false tests/slice.test.js
```

### Expected failures

Some tests fail because they expose real defects in the library, so `npm test` currently reports failing tests. The library source is not changed to hide them. The defects are written up in `docs/bug_reports/`.

## Continuous integration

`.github/workflows/node.js.yml` runs on every push and pull request to `main`. It installs dependencies with `npm ci`, runs `npm test`, publishes the Jest results in the Actions run (dorny/test-reporter) and uploads `lcov.info` to Coveralls using the built-in `GITHUB_TOKEN`.
