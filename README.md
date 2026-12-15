# Unit Testing with Vitest

An individual testing coursework project from Medieinstitutet, focused on validating the behavior of a provided todo application rather than changing its functionality.

## Test scope

The assignment covers adding, toggling and deleting todos, including invalid input, missing items and state transitions. Tests are intended to be isolated and assert observable behavior.

## Run locally

```bash
npm install
npm run dev
```

## Run tests and coverage

```bash
npx vitest run
npm run test-coverage
npm run check
npm run build
```

Coverage is measured by the test tooling; this README does not claim a particular coverage percentage without a current run.

## Stack

TypeScript, Vite, Vitest, ESLint and Bootstrap.
