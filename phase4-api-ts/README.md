# Phase 4 — API automation in TypeScript

The TypeScript counterpart to [`phase4-api`](../phase4-api). Same 43 tests against
the same JSONPlaceholder endpoints.

## Setup

```bash
npm install
```

No browser download is needed — these tests are HTTP-only.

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

| phase4-api | phase4-api-ts |
|---|---|
| `requests` | Playwright's `request` fixture (`APIRequestContext`) |
| `jsonschema` | `ajv` + a `validateSchema()` wrapper |
| `schemas.py` | `schemas.ts` |
| `conftest.py` `base_url` fixture | `baseURL` in `playwright.config.ts` |
| `conftest.py` `api_session` fixture | `apiSession` fixture in `fixtures.ts` |
| `conftest.py` `sample_post` fixture | `samplePost` fixture in `fixtures.ts` |
| `pytest.ini` | `playwright.config.ts` |

## Notes on the port

- **Schema validation had to be adapted, not translated.** Python's `jsonschema`
  `validate()` *throws* on a bad payload; `ajv` *returns a boolean*. The
  `validateSchema()` helper in `schemas.ts` restores throw-on-failure so the
  tests read the same way — and so the deliberate-failure test still has
  something to catch.
- **`response.elapsed` has no equivalent.** The `response time` test in
  `api-basics.spec.ts` times the round trip with `Date.now()` instead.
- **Headers are lowercased.** `requests` allowed `response.headers["Content-Type"]`;
  Playwright normalizes to `response.headers()['content-type']`.
- **A misleading comment was corrected.** `test_chaining.py`'s
  `test_create_and_retrieve_post` captured a created ID and then silently fetched
  `/posts/1` instead. That's actually correct behavior — JSONPlaceholder fakes
  writes and never persists them — but the Python version didn't say so. The
  port keeps the same requests and explains why.
