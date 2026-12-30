from playwright.sync_api import Page, expect
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage
from pages.cart_page import CartPage

def test_add_item_and_view_cart(inventory_page: InventoryPage):
    # Get the name of the first item before adding
    first_item_name = inventory_page.item_names.first.text_content()

    # Add it to cart and navigate to cart
    inventory_page.add_first_item_to_cart()
    cart = inventory_page.go_to_cart()

    # Verify it arrived in the cart
    expect(cart.cart_items).to_have_count(1)
    assert first_item_name in cart.get_item_names()

def test_cart_is_empty_by_default(inventory_page: InventoryPage):
    cart = inventory_page.go_to_cart()
    expect(cart.cart_items).to_have_count(0)

def test_remove_item_from_cart(inventory_page: InventoryPage):
    inventory_page.add_first_item_to_cart()
    cart = inventory_page.go_to_cart()
    expect(cart.cart_items).to_have_count(1)
    cart.remove_first_item()
    expect(cart.cart_items).to_have_count(0)

def test_add_multiple_items_to_cart(inventory_page: InventoryPage):
    # Add first two items
    inventory_page.add_to_cart_buttons.nth(0).click()
    inventory_page.add_to_cart_buttons.nth(1).click()
    assert inventory_page.get_cart_count() == "2"
    cart = inventory_page.go_to_cart()
    expect(cart.cart_items).to_have_count(2)

def test_checkout_button_navigates(inventory_page: InventoryPage):
    inventory_page.add_first_item_to_cart()
    cart = inventory_page.go_to_cart()
    cart.proceed_to_checkout()
    expect(inventory_page.page).to_have_url("https://www.saucedemo.com/checkout-step-one.html")
    