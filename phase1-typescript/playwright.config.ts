import { defineConfig } from '@playwright/test';

/**
 * Phase 1 tests are pure logic - no browser is involved, so no `projects`
 * block is needed here. Playwright only starts a browser when a test actually
 * requests the `page` or `browser` fixture.
 *
 * The pytest equivalent of this file is pytest.ini.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
});
