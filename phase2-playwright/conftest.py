import pytest
from playwright.sync_api import Page
from pages.login_page import LoginPage
from pages.inventory_page import InventoryPage


BASE_URL = "https://www.saucedemo.com"
USERNAME = "standard_user"
PASSWORD = "secret_sauce"

@pytest.fixture
def login_page(page: Page):
    """Returns a LoginPage object navigated to the login screen."""
    lp = LoginPage(page)
    lp.navigate()
    return lp

@pytest.fixture
def inventory_page(page: Page):
    """Logs in and returns an InventoryPage object ready to use."""
    lp = LoginPage(page)
    lp.navigate()
    lp.login(USERNAME, PASSWORD)
    page.wait_for_url("**/inventory.html")
    return InventoryPage(page)

@pytest.fixture(scope="function", autouse=True)
def trace_each_test(page: Page, request):
    """Starts a trace for every test and saves it on failure."""
    page.context.tracing.start(screenshots=True, snapshots=True, sources=True)
    yield
    if request.node.rep_call.failed:
        trace_path = f"test-results/trace-{request.node.name}.zip"
        page.context.tracing.stop(path=trace_path)
    else:
        page.context.tracing.stop()

@pytest.hookimpl(tryfirst=True, hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    rep = outcome.get_result()
    setattr(item, "rep_" + rep.when, rep)

def pytest_html_report_title(report):
    report.title = "RJ Esbenshade - Automation Test Report"