# Software Testing Project

[![Coverage Status](https://coveralls.io/repos/github/AleksiKorp/COMP.SE.200-2026-2027/badge.svg?branch=main&v=2)](https://coveralls.io/github/AleksiKorp/COMP.SE.200-2026-2027?branch=main)

A unit-testing project completed for the **COMP.SE.200 Software Testing** course at Tampere University.

The project applies systematic test design, automated testing, continuous integration, and coverage analysis to a provided JavaScript utility library. The main objective is to evaluate selected library functions against their documented behaviour while maintaining traceability to the test plan created during the first phase of the assignment.

> This repository is an academic testing project. The underlying library was provided for the assignment and was not developed by the project team.

## Scope

Testing focuses on ten prioritized functions from the provided utility library.

The test suites include:

- tests derived from the phase-one test plan;
- AI-assisted test suites for two selected functions;

The hidden `.internal` directory is excluded from test planning, test implementation, test reports, and coverage reporting, as required by the assignment.

## Technology

| Tool | Purpose |
| --- | --- |
| JavaScript | Test and library implementation language |
| Node.js | Test execution environment |
| Jest | Test runner, assertions, mocks, and coverage collection |
| jest-extended | Additional Jest matchers |
| jest-chain | Chained Jest assertions |
| GitHub Actions | Continuous integration |
| Coveralls | Coverage reporting |
| npm | Dependency and script management |

## Repository structure

```text
.
├── .github/
│   └── workflows/       # GitHub Actions workflows
├── docs/                # Test plan, reports, and supporting documentation
├── src/                 # Provided library source code
│   └── .internal/       # Excluded from the assignment scope
├── tests/               # Automated test suites
├── package.json         # Dependencies and npm scripts
├── README.md
└── LICENSE
```

## Getting started

### Prerequisites

Install:

- Git;
- a current Node.js LTS release;
- npm, which is included with Node.js.

The versions used by the project can be checked with:

```bash
node --version
npm --version
```

### Installation

Clone the repository and install the locked dependency versions:

```bash
git clone https://github.com/AleksiKorp/COMP.SE.200-2026-2027.git
cd COMP.SE.200-2026-2027
npm install
```
## Running the tests

Run the complete local test suite:

```bash
npm test
```

Run the tests and collect coverage:

```bash
npm run test:coverage
```

## Continuous integration

GitHub Actions runs the automated test suite when changes are pushed or submitted through a pull request.

The CI workflow performs following actions:

1. check out the repository;
2. install the selected Node.js version;
3. install dependencies with `npm ci`;
4. execute the test suite;
5. generate an LCOV coverage report;
6. upload the coverage result to Coveralls.

Since fixes to the library functions are not to be done as part of this project, the workflow usually fails indicating bugs in the test library. A passing workflow indicates that the automated test command completed successfully but it does not by itself prove that the library is defect-free or that the test suite is complete. 

## Coverage

Coverage is collected for the assignment's selected public library components.

The configuration excludes:

- `src/.internal/**`;
- dependencies and generated output;
- test files;

Coverage is used as a diagnostic measure rather than as the sole measure of test quality. High statement coverage can still miss boundary conditions, incorrect assertions, and combinations of inputs.

Coverage results are available through the Coveralls badge at the top of this README.

## Test results and defects

Known defects and final test results are documented in issues tab on GitHub as bug reports.

## Contributors

- Aleksi Korpilahti
- Linnea Karjala

Testing work was completed collaboratively for the COMP.SE.200 Software Testing course at Tampere University.

This repository contains testing work produced by students. The library under test and the assignment specification originate from the course material.

The presence of the source library in this repository must not be interpreted as a claim that the project contributors authored that library.
