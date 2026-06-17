import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select

@pytest.fixture
def driver():
    driver = webdriver.Firefox()
    driver.implicitly_wait(10)
    yield driver
    driver.quit

# Helper to log in - we'll move this to a fixture later
def login(driver):
    driver.get("https://www.saucedemo.com")
    driver.find_element(By.ID, "user-name").send_keys("standard_user")
    driver.find_element(By.ID, "password").send_keys("secret_sauce")
    driver.find_element(By.ID, "login-button").click()

def test_locator_by_css_selector(driver):
    driver.get("https://www.saucedemo.com")
    username = driver.find_element(By.CSS_SELECTOR, "#user-name")
    username.send_keys("standard_user")
    assert username.get_attribute("value") == "standard_user"

def test_locator_by_xpath(driver):
    driver.get("https://www.saucedemo.com")
    # XPath - useful when CSS selectors won't reach the element
    button = driver.find_element(By.XPATH, "//input[@id='login-button']")
    assert button.is_displayed()

def test_explicit_wait_for_element(driver):
    login(driver)
    # Wait explicitly until inventory list is visible
    wait = WebDriverWait(driver, 10)
    inventory = wait.until(
        EC.visibility_of_element_located((By.CLASS_NAME, "inventory_list"))
    )
    assert inventory.is_displayed()

def test_explicit_wait_for_text(driver):
    driver.get("https://www.saucedemo.com")
    driver.find_element(By.ID, "user-name").send_keys("locked_out_user")
    driver.find_element(By.ID, "password").send_keys("secret_sauce")
    driver.find_element(By.ID, "login-button").click()
    # Wait until error message contains specific text
    wait = WebDriverWait(driver, 10)
    error = wait.until(
        EC.visibility_of_element_located((By.CSS_SELECTOR, "[data-test='error']"))
    )
    assert "locked out" in error.text

def test_dropdown_interaction(driver):
    login(driver)
    # Select class handles dropdowns cleanly
    dropdown = Select(driver.find_element(By.CLASS_NAME, "product_sort_container"))
    dropdown.select_by_value("lohi")
    prices = driver.find_elements(By.CLASS_NAME, "inventory_item_price")
    price_values = [float(p.text.replace("$", "")) for p in prices]
    assert price_values == sorted(price_values)

def test_wait_until_clickable(driver):
    login(driver)
    wait = WebDriverWait(driver, 10)
    # Wait until button is clickable - not just visible
    add_button = wait.until(
        EC.element_to_be_clickable((By.CSS_SELECTOR, ".btn_inventory"))
    )
    add_button.click()
    badge = driver.find_element(By.CLASS_NAME, "shopping_cart_badge")
    assert badge.text == "1"