import { test, expect } from '@playwright/test';

// Port of phase2-playwright/test_locators.py

test('login with getByRole', async ({ page }) => {
  // Using role-based locators where possible
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products')).toBeVisible();
});

test('product list loaded', async ({ page }) => {
  // Login first, then check inventory
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Check multiple things on the inventory page
  await expect(page.locator('.inventory_list')).toBeVisible();
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('add item to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add first item to cart
  await page.locator('.btn_inventory').first().click();

  // Cart badge should now show 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('product sort dropdown', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Interact with dropdown
  await page.locator('.product_sort_container').selectOption('za');
  const firstItem = page.locator('.inventory_item_name').first();
  await expect(firstItem).toHaveText('Test.allTheThings() T-Shirt (Red)');
});
