import { defineConfig } from '@playwright/test';

/**
 * Replaces phase4-api/pytest.ini.
 *
 * `baseURL` here is what the `base_url` fixture in phase4-api/conftest.py
 * provided - every request in the suite can now use a relative path.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
});
