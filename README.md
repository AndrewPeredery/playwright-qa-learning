# Playwright QA Automation Framework

A hands-on UI test automation project built with **Playwright and JavaScript**, focused on validating e-commerce customer journeys.

The project demonstrates practical test automation concepts, reusable Page Object Model architecture, parameterized testing, and cross-browser execution.

## Project Overview

The framework automates key customer workflows on the [SauceDemo](https://www.saucedemo.com/) demo e-commerce application.

### Automated Scenarios

- Customer login with valid and invalid credentials
- Product selection and product detail validation
- Add products to the shopping cart
- Complete the checkout process
- Validate customer information and order summary
- Verify subtotal, tax, and order total calculations
- Remove products from the cart and verify the empty-cart state

## Technology Stack

- **JavaScript**
- **Playwright**
- **Node.js**
- **Page Object Model (POM)**
- **Git and GitHub**
- **HTML test reports**

## Project Structure

```text
playwright-qa-learning/
│
├── e2e/
│   ├── ecommerce.spec.js
│   ├── example.spec.js
│   ├── parameterized-login.spec.js
│   └── smoke.spec.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── CheckoutPage.js
│
├── utils/
│   └── test-data.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Design

The project uses the Page Object Model to separate page-specific interactions from test scenarios.

- **LoginPage:** Handles customer login.
- **ProductsPage:** Handles product selection and cart operations.
- **CheckoutPage:** Handles checkout details and order summary validation.
- **test-data.js:** Centralizes reusable test data, including credentials, customer information, product details, and tax rate.

This structure improves maintainability and reduces duplication across test scenarios.

## Cross-Browser Testing

The Playwright configuration supports three browser projects:

- Chromium
- Firefox
- WebKit

Tests can run across all configured browsers.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/AndrewPeredery/playwright-qa-learning.git
```

Navigate to the project:

```bash
cd playwright-qa-learning
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in Chromium only:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test e2e/ecommerce.spec.js
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Current Project Status

The framework currently includes:

- Reusable Page Object Model classes
- Parameterized product purchase scenarios
- Parameterized cart-removal scenarios
- Login validation scenarios
- Checkout and order-total assertions
- Chromium, Firefox, and WebKit configuration

**Latest recorded full-suite result:** 42 test executions passed across the configured browser projects.

## Learning and Development Roadmap

Planned areas of further development:

- Expand negative and edge-case coverage
- Improve test architecture and maintainability
- Add API testing and UI/API integration scenarios
- Explore CI/CD execution with GitHub Actions
- Introduce AI-assisted test design and automation workflows

---

**Author:** Andrew Peredery  
**Repository:** https://github.com/AndrewPeredery/playwright-qa-learning
