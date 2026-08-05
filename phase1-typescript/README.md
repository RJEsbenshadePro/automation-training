# Phase 1 — TypeScript & Playwright Test foundations

The TypeScript counterpart to [`phase1-python`](../phase1-python). Same 31 tests,
same coverage, expressed with TypeScript types and Playwright Test.

## Setup

```bash
npm install
```

No browser download is needed — these tests are pure logic and never open a page.

## Running

```bash
npm test
```

Other useful commands:

```bash
npm run typecheck
```

```bash
npm run report
```

## How the pytest concepts map

| phase1-python | phase1-typescript |
|---|---|
| `test_basics.py` | `tests/basics.spec.ts` |
| `test_classes.py` | `tests/classes.spec.ts` — adds a `Role` union type so an invalid role is a compile error |
| `test_fixtures.py` | `tests/fixtures.spec.ts` — `@pytest.fixture` becomes `test.extend<Fixtures>()` |
| `test_parametrize.py` | `tests/parametrize.spec.ts` — `@pytest.mark.parametrize` becomes a `for...of` loop declaring one `test()` per case |
| `test_json_data.py` | `tests/json-data.spec.ts` — `open("test_data.json")` becomes a typed `import` |
| `pytest.ini` | `playwright.config.ts` |

## Notes on the port

- **JSON loading is path-safe now.** The Python version called
  `open("test_data.json")` at import time, so it only worked when pytest was
  launched from inside the phase folder. The TS import resolves relative to the
  source file, so the suite runs from anywhere.
- **Parametrized cases keep their identity.** Each loop iteration declares a
  separate `test()`, so a single failing case reports on its own rather than
  collapsing the whole loop into one failure.
