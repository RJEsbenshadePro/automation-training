# Phase 3 — Selenium Automation Framework

A browser automation framework built with Selenium WebDriver and pytest,
targeting the SauceDemo e-commerce demo application. Built as a direct
companion to the Phase 2 Playwright framework to demonstrate proficiency
across both modern and legacy automation tooling.

## What This Project Covers
- Page Object Model (POM) architecture
- Selenium WebDriver with Firefox (geckodriver)
- Explicit waits with WebDriverWait and ExpectedConditions
- Data-driven testing with external JSON test data and pytest parametrize
- Shared fixtures via conftest.py
- HTML test reporting with pytest-html
- Locator strategies: ID, CSS Selector, XPath, Class Name

## Tech Stack
- Python 3.x
- Selenium WebDriver 4.x
- pytest
- pytest-html

## Project Structure

```text
phase3-selenium/
├── conftest.py                # Shared driver, login, and inventory fixtures
├── pytest.ini                 # pytest configuration and HTML report settings
├── test_data.json             # External test data for parametrized tests
├── pages/
│   ├── init.py
│   ├── login_page.py          # Login page object
│   └── inventory_page.py      # Inventory page object
├── test_pom.py                # POM-based tests
├── test_data_driven.py        # Parametrized data-driven tests
├── test_first_selenium.py     # Basic Selenium browser tests
└── test_locators_waits.py     # Locator strategies and explicit waits
```

## Setup & Installation
1. Clone the repo:
git clone https://github.com/RJEsbenshadePro/phase3-selenium.git
2. Navigate to the project folder:
cd phase3-selenium
3. Create and activate a virtual environment:
python3 -m venv venv
source venv/bin/activate
4. Install dependencies:
pip install selenium pytest pytest-html
5. Install Firefox:
   Firefox is required as the browser driver. Download from
   [firefox.com](https://www.firefox.com) if not already installed.
   Selenium 4 manages the geckodriver automatically.

## Running Tests

Run the full suite: pytest -v

Run a specific test file: pytest test_pom.py -v

Run a specific test: 
pytest test_pom.py::test_inventory_item_count -v

## Test Report
An HTML report is automatically generated after every run:
open test-results/report.html


## Selenium vs Playwright
This framework intentionally mirrors the structure of the
[Phase 2 Playwright framework](https://github.com/RJEsbenshadePro/phase2-playwright)
to demonstrate that POM architecture is tool-agnostic. Key differences:

- Selenium requires explicit browser driver management vs Playwright's built-in handling
- Waits must be managed manually with WebDriverWait vs Playwright's auto-wait
- find_element/find_elements distinction vs Playwright's unified locator API

## Application Under Test
[SauceDemo](https://www.saucedemo.com) — a purpose-built e-commerce
demo application designed for automation practice.