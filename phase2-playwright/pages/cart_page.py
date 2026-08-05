from playwright.sync_api import Page, expect

class CartPage:

    def __init__(self, page: Page):
        self.page = page
        self.cart_items = page.locator(".cart_item")
        self.item_names = page.locator(".inventory_item_name")
        self.item_prices = page.locator(".inventory_item_price")
        self.checkout_button = page.locator("[data-test='checkout']")
        self.continue_shopping = page.locator("[data-test='continue-shopping']")
        self.remove_buttons = page.locator("[data-test^='remove']")

    def navigate(self):
        self.page.goto("https://www.saucedemo.com/cart.html")

    def get_item_count(self):
        return self.cart_items.count()
    
    def get_item_names(self):
        return self.item_names.all_text_contents()
    
    def remove_first_item(self):
        self.remove_buttons.first.click()

    def proceed_to_checkout(self):
        self.checkout_button.click()
        