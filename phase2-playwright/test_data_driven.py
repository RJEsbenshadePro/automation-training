import pytest
import json
from pathlib import Path
from playwright.sync_api import Page
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage

# Load test data once at the top.
# Resolved relative to this file, not the working directory, so the suite runs
# from anywhere - not just from inside the phase folder.
DATA_FILE = Path(__file__).parent / "test_data.json"
with DATA_FILE.open("r") as f:
    data = json.load(f)

# --- Parametrize valid logins ---
@pytest.mark.parametrize("user", data["valid_users"])
def test_valid_users_can_login(page: Page, user):
    login = LoginPage(page)
    login.navigate()
    login.login(user["username"], user["password"])
    page.wait_for_url("**/inventory.html")
    assert "inventory" in page.url

# --- Parametrize invalid logins ---
@pytest.mark.parametrize("user", data["invalid_users"])
def test_invalid_users_see_errors(page: Page, user):
    login = LoginPage(page)
    login.navigate()
    login.login(user["username"], user["password"])
    error = login.get_error_message()
    assert user["error"] in error

# --- Parametrize sort options ---
@pytest.mark.parametrize("sort", data["sort_options"])
def test_all_sort_options_work(inventory_page: InventoryPage, sort):
    inventory_page.sort_by(sort["option"])
    # Verify the dropdown actually changed
    selected = inventory_page.sort_dropdown.input_value()
    assert selected == sort["option"]
    