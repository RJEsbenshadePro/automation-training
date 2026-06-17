from __future__ import annotations
from playwright.sync_api import Page, expect

class InventoryPage:

    def __init__(self, page: Page):
        self.page = page
        self.inventory_list = page.locator(".inventory_list")
        self.inventory_items = page.locator(".inventory_item")
        self.cart_badge = page.locator(".shopping_cart_badge")
        self.sort_dropdown = page.locator(".product_sort_container")
        self.add_to_cart_buttons = page.locator(".btn_inventory")
        self.item_names = page.locator(".inventory_item_name")
        self.item_prices = page.locator(".inventory_item_price")

    def add_first_item_to_cart(self):
        self.add_to_cart_buttons.first.click()

    def sort_by(self, option: str):
        self.sort_dropdown.select_option(option)

    def get_item_count(self):
        return self.inventory_items.count()

    def get_cart_count(self):
        return self.cart_badge.text_content()

    def get_all_prices(self):
        prices = self.item_prices.all_text_contents()
        return [float(p.replace("$", "")) for p in prices]
    
    def go_to_cart(self):
        self.page.locator(".shopping_cart_link").click()
        from pages.cart_page import CartPage
        return CartPage(self.page)
    