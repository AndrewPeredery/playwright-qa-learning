
# Playwright UI & API Automation Framework

![Playwright Tests](https://github.com/AndrewPeredery/playwright-qa-learning/actions/workflows/playwright.yml/badge.svg)

An AI-assisted test automation portfolio built with **Playwright and JavaScript**, demonstrating maintainable UI and REST API automation, reusable framework architecture, cross-browser testing, and continuous integration.

Developed by a Senior QA professional with extensive enterprise software testing, system integration, and data validation experience.

## Project Highlights

- 48 passing automated test executions
- 42 cross-browser UI test executions
- 6 REST API test scenarios
- Chromium, Firefox, and WebKit coverage
- Page Object Model (POM)
- Custom Playwright fixtures
- Reusable API client and response validators
- Centralized test data
- GitHub Actions CI integration
- AI-assisted development and code review

## Applications Under Test

| Application | Testing Scope |
|---|---|
| [SauceDemo](https://www.saucedemo.com/) | E-commerce UI automation |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | REST API automation |

## UI Test Coverage

- Positive and negative login scenarios
- Parameterized product selection
- Product detail validation
- Shopping cart operations
- Cart removal and empty-cart validation
- End-to-end checkout workflows
- Customer information validation
- Subtotal, tax, and order total calculations
- Smoke and regression testing

## REST API Test Coverage

| Method | Scenario | Expected Status |
|---|---|---|
| GET | Retrieve an existing post | 200 |
| GET | Retrieve a nonexistent post | 404 |
| POST | Create a new post | 201 |
| PUT | Update an existing post | 200 |
| PATCH | Partially update an existing post | 200 |
| DELETE | Delete an existing post | 200 |

API validation includes:

- HTTP status codes
- Response content types
- JSON response bodies
- Data types and required properties
- Request and response data consistency
- Unchanged resource properties
- Negative response validation

JSONPlaceholder simulates write operations without permanently modifying its underlying data.

## Technology Stack

- JavaScript
- Playwright
- Node.js
- REST APIs and JSON
- Git and GitHub
- GitHub Actions
- HTML test reporting

## Project Structure

```text
playwright-qa-learning/
│
├── .github/
│   └── workflows/
│
├── api/
│   └── posts.spec.js
│
├── clients/
│   └── PostsClient.js
│
├── e2e/
│   ├── ecommerce.spec.js
│   ├── example.spec.js
│   ├── parameterized-login.spec.js
│   └── smoke.spec.js
│
├── fixtures/
│   └── api-fixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── CheckoutPage.js
│
├── utils/
│   ├── test-data.js
│   ├── api-test-data.js
│   └── api-validators.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Architecture

### UI Automation

The Page Object Model separates page-specific interactions from test scenarios.

- **LoginPage:** Customer authentication.
- **ProductsPage:** Product selection and cart operations.
- **CheckoutPage:** Checkout workflows and order validation.
- **test-data.js:** Centralized UI test data.

### API Automation

The API framework separates test scenarios, HTTP requests, test data, and response validation.

- **PostsClient.js:** Reusable HTTP request methods.
- **api-fixtures.js:** Automatic client initialization and test isolation.
- **api-test-data.js:** Centralized request payloads and resource identifiers.
- **api-validators.js:** Reusable HTTP status, content-type, and JSON response validation.
- **posts.spec.js:** API test scenarios and business-specific assertions.

### Design Principles

- Separation of responsibilities
- DRY (Don't Repeat Yourself)
- Test isolation
- Reusable components
- Parameterized testing
- Maintainable test data
- Preservation of assertion coverage during refactoring

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/AndrewPeredery/playwright-qa-learning.git
cd playwright-qa-learning
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run the complete regression suite:

```bash
npx playwright test
```

Run API tests only:

```bash
npx playwright test --project=api
```

Run Chromium tests:

```bash
npx playwright test --project=chromium
```

Run Firefox tests:

```bash
npx playwright test --project=firefox
```

Run WebKit tests:

```bash
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test e2e/ecommerce.spec.js
```

Run Chromium in headed mode:

```bash
npx playwright test --project=chromium --headed
```

View the HTML test report:

```bash
npx playwright show-report
```

## Continuous Integration

The project integrates with GitHub Actions for automated test execution.

CI configuration includes:

- Cross-browser UI and REST API execution
- Parallel test execution
- CI-specific retry configuration
- Optimized browser execution settings
- HTML test reporting

## Latest Verified Results

December 10, 2026

| Metric | Result |
|---|---|
| Chromium executions | 14 passed |
| Firefox executions | 14 passed |
| WebKit executions | 14 passed |
| REST API tests | 6 passed |
| Total local executions | 48 passed |
| Local pass rate | 100% |
| Local regression duration | Approximately 1.1 minutes |
| GitHub Actions workflow | Successful |

## AI-Assisted Quality Engineering

AI assistance is used to support:

- Framework design
- Test implementation
- Code refactoring
- Troubleshooting and debugging
- Code review
- Documentation

AI-generated suggestions are reviewed and validated through test execution and regression testing.

The objective is to combine established quality assurance practices with modern automation and AI-assisted engineering workflows.

## Development Roadmap

- Expand negative and edge-case coverage
- Introduce additional API validation scenarios
- Explore UI and API integration testing
- Expand e-commerce smoke and regression coverage
- Improve test reporting and diagnostics
- Explore AI-assisted test generation and orchestration

## Author

**Andrew Peredery**

Senior QA Analyst | Enterprise Systems QA | Integration Testing | AI-Assisted Test Automation

- [LinkedIn](https://www.linkedin.com/in/perederii/)
- [GitHub](https://github.com/AndrewPeredery)

---

This independent technical portfolio demonstrates practical automation capabilities using publicly available demo applications.
