import { test as base } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { InventoryPage } from './pages/inventory.page';

// Port of phase2-playwright/conftest.py
//
// Two of the four things conftest.py did don't appear here, because Playwright
// Test does them in configuration instead:
//   - the trace_each_test fixture + pytest_runtest_makereport hook
//     -> `trace: 'retain-on-failure'` in playwright.config.ts
//   - pytest_html_report_title
//     -> the HTML reporter's `title` option in playwright.config.ts

export const BASE_URL = 'https://www.saucedemo.com';
export const USERNAME = 'standard_user';
export const PASSWORD = 'secret_sauce';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  /** Returns a LoginPage object navigated to the login screen. */
  loginPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.navigate();
    await use(lp);
  },

  /** Logs in and returns an InventoryPage object ready to use. */
  inventoryPage: async ({ page }, use) => {
    const lp = new LoginPage(page);
    await lp.navigate();
    await lp.login(USERNAME, PASSWORD);
    await page.waitForURL('**/inventory.html');
    await use(new InventoryPage(page));
  },
});

export { expect } from '@playwright/test';
