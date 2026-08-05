import { Locator, Page } from '@playwright/test';
import { CartPage } from './cart.page';

// Port of phase2-playwright/pages/inventory_page.py
//
// The Python version imported CartPage *inside* goToCart() to dodge a circular
// import. Nothing here is circular (cart.page.ts doesn't import this file), so
// the import sits at the top where it belongs.

export class InventoryPage {
  readonly page: Page;

  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly addToCartButtons: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('.product_sort_container');
    this.addToCartButtons = page.locator('.btn_inventory');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async addFirstItemToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getItemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async getCartCount(): Promise<string> {
    return (await this.cartBadge.textContent()) ?? '';
  }

  async getAllPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((p) => parseFloat(p.replace('$', '')));
  }

  async goToCart(): Promise<CartPage> {
    await this.page.locator('.shopping_cart_link').click();
    return new CartPage(this.page);
  }
}
