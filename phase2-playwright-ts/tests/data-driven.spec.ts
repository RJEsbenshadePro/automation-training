import { test, expect } from '../fixtures';
import { LoginPage } from '../pages/login.page';
import testData from '../test-data.json';

// Port of phase2-playwright/test_data_driven.py
//
// @pytest.mark.parametrize over JSON data becomes a for...of loop that declares
// one test() per row. Each row is still an independently reported test.

// --- Valid logins ---
for (const user of testData.valid_users) {
  test(`valid user can login: ${user.username}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login(user.username, user.password);
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory');
  });
}

// --- Invalid logins ---
for (const user of testData.invalid_users) {
  const label = user.username === '' ? '(empty username)' : user.username;
  test(`invalid user sees error: ${label} / ${user.error}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login(user.username, user.password);
    const error = await login.getErrorMessage();
    expect(error).toContain(user.error);
  });
}

// --- Sort options ---
for (const sort of testData.sort_options) {
  test(`sort option works: ${sort.label}`, async ({ inventoryPage }) => {
    await inventoryPage.sortBy(sort.option);
    // Verify the dropdown actually changed
    const selected = await inventoryPage.sortDropdown.inputValue();
    expect(selected).toBe(sort.option);
  });
}
