
# Playwright E-Commerce Automation Project

## Project Overview

This project automates the end-to-end testing of the SauceDemo e-commerce application using Playwright with JavaScript.

The project follows the Page Object Model (POM) design pattern and uses custom fixtures and JSON test data for reusable and maintainable test automation.

**Application URL:** https://www.saucedemo.com/

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- JSON Test Data
- Custom Fixtures


## Project Structure

```text
playwright-ecommerce-automation/
│
├── fixtures/
│   └── test.js
│
├── pages/
│   ├── loginPage.js
│   ├── productsPage.js
│   ├── cartPage.js
│   └── checkoutPage.js
│
├── test-data/
│   └── testData.json
│
├── tests/
│   └── example.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Scenarios

### Login
- Verify SauceDemo login page
- Verify successful login
- Verify login with invalid password
- Verify login with empty username
- Verify login with empty password
- Verify login with locked out user

### Products
- Verify products page
- Verify all products are displayed
- Verify product names
- Verify products sorting from A to Z
- Verify products sorting from Z to A
- Verify products sorting by price (Low to High)
- Verify products sorting by price (High to Low)

### Cart
- Verify add first product to cart
- Verify remove first product from cart
- Verify product in cart
- Verify remove product from cart

### Checkout
- Verify complete checkout flow
- Verify checkout with empty first name
- Verify checkout with empty postal code


## Installation

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests using a single worker:

```bash
npx playwright test --workers=1
```

## HTML Test Report

View the Playwright HTML report:

```bash
npx playwright show-report
```
