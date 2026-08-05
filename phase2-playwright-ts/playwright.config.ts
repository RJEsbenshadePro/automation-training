import { defineConfig, devices } from '@playwright/test';

/**
 * Replaces phase2-playwright/pytest.ini AND the reporting/tracing hooks that
 * lived in phase2-playwright/conftest.py.
 *
 * The Python suite hand-rolled trace-on-failure with a `pytest_runtest_makereport`
 * hook plus an autouse fixture (16 lines). Playwright Test has that built in, so
 * it collapses to the single `trace` setting below.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // CI hardening. These tests drive the live SauceDemo site, so external flake
  // is the main thing that breaks a build here - retry rather than fail.
  // forbidOnly stops a stray test.only() from silently passing CI.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
        // conftest.py: pytest_html_report_title
        title: 'RJ Esbenshade - Automation Test Report',
      },
    ],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // pytest.ini: --screenshot=only-on-failure
    screenshot: 'only-on-failure',
    // conftest.py: trace_each_test fixture + pytest_runtest_makereport hook
    trace: 'retain-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
