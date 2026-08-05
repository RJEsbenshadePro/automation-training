import { Locator, Page } from '@playwright/test';

// Port of phase2-playwright/pages/cart_page.py

export class CartPage {
  readonly page: Page;

  readonly cartItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly checkoutButton: Locator;
  readonly continueShopping: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator("[data-test='checkout']");
    this.continueShopping = page.locator("[data-test='continue-shopping']");
    this.removeButtons = page.locator("[data-test^='remove']");
  }

  async navigate(): Promise<void> {
    // The Python original had a typo here ("htpps://www.saucedemo/cart.html"),
    // which would have thrown had any test called it. Corrected in this port.
    await this.page.goto('https://www.saucedemo.com/cart.html');
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getItemNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async removeFirstItem(): Promise<void> {
    await this.removeButtons.first().click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
