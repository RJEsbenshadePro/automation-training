from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

def test_successful_login(login_page: LoginPage):
    login_page.login("standard_user", "secret_sauce")
    assert "inventory" in login_page.driver.current_url

def test_failed_login_error(login_page: LoginPage):
    login_page.login("locked_out_user", "secret_sauce")
    error = login_page.get_error_message()
    assert "locked out" in error

def test_empty_username_error(login_page: LoginPage):
    login_page.login("", "secret_sauce")
    error = login_page.get_error_message()
    assert "Username is required" in error

def test_inventory_item_count(inventory_page: InventoryPage):
    assert inventory_page.get_item_count() == 6

def test_add_item_to_cart(inventory_page: InventoryPage):
    inventory_page.add_first_item_to_cart()
    assert inventory_page.get_cart_count() == "1"

def test_sort_low_to_high(inventory_page: InventoryPage):
    inventory_page.sort_by("lohi")
    prices = inventory_page.get_all_prices()
    assert prices == sorted(prices)

def test_sort_high_to_low(inventory_page: InventoryPage):
    inventory_page.sort_by("hilo")
    prices = inventory_page.get_all_prices()
    assert prices == sorted(prices, reverse=True)