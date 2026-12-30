import { test, expect } from '../fixtures';

// Port of phase2-playwright/test_cart.py

test('add item and view cart', async ({ inventoryPage }) => {
  // Get the name of the first item before adding
  const firstItemName = await inventoryPage.itemNames.first().textContent();

  // Add it to cart and navigate to cart
  await inventoryPage.addFirstItemToCart();
  const cart = await inventoryPage.goToCart();

  // Verify it arrived in the cart
  await expect(cart.cartItems).toHaveCount(1);
  expect(await cart.getItemNames()).toContain(firstItemName);
});

test('cart is empty by default', async ({ inventoryPage }) => {
  const cart = await inventoryPage.goToCart();
  await expect(cart.cartItems).toHaveCount(0);
});

test('remove item from cart', async ({ inventoryPage }) => {
  await inventoryPage.addFirstItemToCart();
  const cart = await inventoryPage.goToCart();
  await expect(cart.cartItems).toHaveCount(1);
  await cart.removeFirstItem();
  await expect(cart.cartItems).toHaveCount(0);
});

test('add multiple items to cart', async ({ inventoryPage }) => {
  // Add first two items
  await inventoryPage.addToCartButtons.nth(0).click();
  await inventoryPage.addToCartButtons.nth(1).click();
  await expect(inventoryPage.cartBadge).toHaveText('2');
  const cart = await inventoryPage.goToCart();
  await expect(cart.cartItems).toHaveCount(2);
});

test('checkout button navigates', async ({ inventoryPage }) => {
  await inventoryPage.addFirstItemToCart();
  const cart = await inventoryPage.goToCart();
  await cart.proceedToCheckout();
  await expect(inventoryPage.page).toHaveURL(
    'https://www.saucedemo.com/checkout-step-one.html'
  );
});
