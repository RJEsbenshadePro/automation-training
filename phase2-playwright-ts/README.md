# Phase 2 — Playwright Page Object Model in TypeScript

The TypeScript counterpart to [`phase2-playwright`](../phase2-playwright). Same 35
tests, same Page Object Model architecture, against the same SauceDemo target.

## Setup

```bash
npm install
```

Then download the browser build this Playwright version needs:

```bash
npx playwright install chromium
```

## Running

```bash
npm test
```

To watch the browser drive the UI live:

```bash
npm run test:headed
```

Other useful commands:

```bash
npm run typecheck
```

```bash
npm run report
```

## How the pytest concepts map

| phase2-playwright | phase2-playwright-ts |
|---|---|
| `pages/login_page.py` | `pages/login.page.ts` |
| `pages/inventory_page.py` | `pages/inventory.page.ts` |
| `pages/cart_page.py` | `pages/cart.page.ts` |
| `conftest.py` fixtures | `fixtures.ts` (`test.extend`) |
| `conftest.py` tracing hook | `trace: 'retain-on-failure'` in `playwright.config.ts` |
| `conftest.py` report title | HTML reporter `title` option in `playwright.config.ts` |
| `pytest.ini` | `playwright.config.ts` |
| `test_*.py` | `tests/*.spec.ts` |

## Notes on the port

- **Everything is `await`ed.** The Python suite used Playwright's *sync* API. The
  TypeScript API is async-only, so page-object methods return promises. This is
  the single biggest readability difference between the two suites.
- **Trace-on-failure got much smaller.** `conftest.py` hand-rolled it with an
  autouse fixture plus a `pytest_runtest_makereport` hook — 16 lines. Playwright
  Test has it built in, so it's now one config line.
- **The circular-import workaround is gone.** `inventory_page.py` imported
  `CartPage` *inside* `go_to_cart()` to dodge a cycle. Nothing here is circular,
  so `inventory.page.ts` imports it at the top.
- **One bug fixed.** `cart_page.py`'s `navigate()` pointed at
  `htpps://www.saucedemo/cart.html` — a misspelled scheme and a missing `.com`.
  It would have thrown if any test had called it. Corrected here.
