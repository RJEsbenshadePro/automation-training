import pytest
from playwright.sync_api import Page, expect
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

def test_successful_login(page: Page):
    login = LoginPage(page)
    login.navigate()
    login.login("standard_user", "secret_sauce")
    page.wait_for_url("**/inventory.html")
    assert "inventory" in page.url

def test_failed_login_shows_error(page: Page):
    login = LoginPage(page)
    login.navigate()
    login.login("wrong_user", "wrong_pass")
    error = login.get_error_message()
    assert "Username and password do not match" in error

def test_inventory_loads_correctly(page: Page):
    login = LoginPage(page)
    login.navigate()
    login.login("standard_user", "secret_sauce")
    inventory = InventoryPage(page)
    expect(inventory.inventory_items).to_have_count(6)

def test_add_item_to_cart(page: Page):
    login = LoginPage(page)
    login.navigate()
    login.login("standard_user", "secret_sauce")
    inventory = InventoryPage(page)
    inventory.add_first_item_to_cart()
    assert inventory.get_cart_count() == "1"

def test_sort_low_to_high(page: Page):
    login = LoginPage(page)
    login.navigate()
    login.login("standard_user", "secret_sauce")
    inventory = InventoryPage(page)
    inventory.sort_by("lohi")
    prices = inventory.get_all_prices()
    assert prices == sorted(prices)
