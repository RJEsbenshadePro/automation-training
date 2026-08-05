import pytest
import json
from pathlib import Path
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

# Resolved relative to this file, not the working directory, so the suite runs
# from anywhere - not just from inside the phase folder.
DATA_FILE = Path(__file__).parent / "test_data.json"
with DATA_FILE.open("r") as f:
    data = json.load(f)

@pytest.mark.parametrize("user", data["valid_users"])
def test_valid_users_can_login(driver, user):
    login = LoginPage(driver)
    login.navigate()
    login.login(user["username"], user["password"])
    assert "inventory" in driver.current_url

@pytest.mark.parametrize("user", data["invalid_users"])
def test_invalid_users_see_error(driver, user):
    login = LoginPage(driver)
    login.navigate()
    login.login(user["username"], user["password"])
    error = login.get_error_message()
    assert user["error"] in error

@pytest.mark.parametrize("sort", data["sort_options"])
def test_all_sort_options_work(inventory_page, sort):
    inventory_page.sort_by(sort["option"])
    assert inventory_page.get_selected_sort() == sort["option"]
