import pytest
from selenium import webdriver
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

USERNAME = "standard_user"
PASSWORD = "secret_sauce"

@pytest.fixture
def driver():
    driver = webdriver.Firefox()
    driver.implicitly_wait(10)
    yield driver
    driver.quit()

@pytest.fixture
def login_page(driver):
    lp = LoginPage(driver)
    lp.navigate()
    return lp

@pytest.fixture
def inventory_page(driver):
    lp = LoginPage(driver)
    lp.navigate()
    lp.login(USERNAME, PASSWORD)
    inventory = InventoryPage(driver)
    inventory.wait_for_page_load()
    return inventory