# Phase 2 — Playwright Automation Framework

A professional browser automation framework built with Playwright and pytest,
targeting the SauceDemo e-commerce demo application.

## What This Project Covers
- Page Object Model (POM) architecture
- Data-driven testing with external JSON test data
- Shared fixtures via conftest.py
- Automatic screenshots on test failure
- Playwright trace viewer integration
- HTML test reporting with pytest-html
- End-to-end user journey tests across multiple pages

## Tech Stack
- Python 3.x
- Playwright (pytest-playwright)
- pytest
- pytest-html

## Project Structure

```text
phase2-playwright/
├── pages/
│   ├── login_page.py        # Login page object
│   ├── inventory_page.py    # Inventory page object
│   └── cart_page.py         # Cart page object
├── conftest.py              # Shared fixtures
├── pytest.ini               # pytest config
├── test_data.json           # External data
├── test_pom.py              # POM tests
├── test_pom_clean.py        # Fixture tests
├── test_data_driven.py      # Parametrized tests
├── test_cart.py             # E2E flow tests
├── test_first_browser.py    # Basic tests
└── test_locators.py         # Locator examples
```


## Setup & Installation
1. Clone the repo:
git clone https://github.com/RJEsbenshadePro/automation-training.git

2. Navigate to the phase 2 folder:
cd automation-training/phase2-playwright

3. Create and activate a virtual environment:
python3 -m venv venv
source venv/bin/activate

4. Install dependencies:
pip install pytest-playwright pytest-html
playwright install

## Running Tests
### Run the full suite:
pytest -v

### Run with visible browser and slow motion:
pytest -v --headed --slowmo 800

### Run a specific test file:
pytest test_cart.py -v

### Run a specific test:
pytest test_cart.py::test_add_item_and_view_cart -v

## Test Report
An HTML report is automatically generated after every run:
open test-results/report.html

## Application Under Test
[SauceDemo](https://www.saucedemo.com) — a purpose-built e-commerce
demo application designed for automation practice.
