import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

// Port of phase2-playwright/test_pom.py
//
// This file builds the page objects by hand in every test. pom-clean.spec.ts is
// the same coverage using fixtures instead - the two are meant to be compared.

test('successful login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('standard_user', 'secret_sauce');
  await page.waitForURL('**/inventory.html');
  expect(page.url()).toContain('inventory');
});

test('failed login shows error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('wrong_user', 'wrong_pass');
  const error = await login.getErrorMessage();
  expect(error).toContain('Username and password do not match');
});

test('inventory loads correctly', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('standard_user', 'secret_sauce');
  const inventory = new InventoryPage(page);
  await expect(inventory.inventoryItems).toHaveCount(6);
});

test('add item to cart', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('standard_user', 'secret_sauce');
  const inventory = new InventoryPage(page);
  await inventory.addFirstItemToCart();
  await expect(inventory.cartBadge).toHaveText('1');
});

test('sort low to high', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('standard_user', 'secret_sauce');
  const inventory = new InventoryPage(page);
  await inventory.sortBy('lohi');
  const prices = await inventory.getAllPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
