import { test, expect } from '../fixtures';

// Port of phase2-playwright/test_pom_clean.py
//
// Same coverage as pom.spec.ts, but the login/navigation setup comes from
// fixtures instead of being repeated in every test.

// --- Login page tests ---
test('failed login shows error', async ({ loginPage }) => {
  await loginPage.login('wrong_user', 'wrong_pass');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Username and password do not match');
});

test('empty username shows error', async ({ loginPage }) => {
  await loginPage.login('', 'secret_sauce');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Username is required');
});

test('empty password shows error', async ({ loginPage }) => {
  await loginPage.login('standard_user', '');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Password is required');
});

// --- Inventory page tests ---
test('inventory item count', async ({ inventoryPage }) => {
  await expect(inventoryPage.inventoryItems).toHaveCount(6);
});

test('add item to cart', async ({ inventoryPage }) => {
  await inventoryPage.addFirstItemToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('sort low to high', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.getAllPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('sort high to low', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('hilo');
  const prices = await inventoryPage.getAllPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});
