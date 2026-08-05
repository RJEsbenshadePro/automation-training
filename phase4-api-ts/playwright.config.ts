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
  // CI hardening. These tests call the live JSONPlaceholder API, so retry on
  // external flake. forbidOnly stops a stray test.only() from passing CI.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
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
