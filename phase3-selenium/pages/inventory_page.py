from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support.ui import Select
from selenium.webdriver.support import expected_conditions as EC

class InventoryPage:

    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, 10)

    def wait_for_page_load(self):
        self.wait.until(
            EC.visibility_of_element_located((By.CLASS_NAME, "inventory_list"))
        )

    def get_item_count(self):
        items = self.driver.find_elements(By.CLASS_NAME, "inventory_item")
        return len(items)
    
    def get_cart_count(self):
        badge = self.driver.find_element(By.CLASS_NAME, "shopping_cart_badge")
        return badge.text
    
    def add_first_item_to_cart(self):
        buttons = self.driver.find_elements(By.CLASS_NAME, "btn_inventory")
        buttons[0].click()

    def sort_by(self, value: str):
        dropdown = Select(
            self.driver.find_element(By.CLASS_NAME, "product_sort_container")
        )
        dropdown.select_by_value(value)

    def get_all_prices(self):
        prices = self.driver.find_elements(By.CLASS_NAME, "inventory_item_price")
        return [float(p.text.replace("$", "")) for p in prices]
    
    def get_all_item_names(self):
        names = self.driver.find_elements(By.CLASS_NAME, "inventory_item_name")
        return [n.text for n in names]
    
    def get_selected_sort(self):
        dropdown = self.driver.find_element(By.CLASS_NAME, "product_sort_container")
        return dropdown.get_attribute("value")