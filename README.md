# Playwright AI Automation Framework

An end-to-end test automation framework built using **Playwright and TypeScript** for UI testing, API testing, and AI-assisted failure analysis.

The framework automates the [Automation Exercise](https://automationexercise.com/) web application and REST APIs, with a focus on maintainability, reusability, debugging, and continuous integration.

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API test automation |
| TypeScript | Test scripting |
| Node.js | Execution environment |
| Page Object Model | Reusable UI components |
| Playwright APIRequestContext | REST API testing |
| Custom Fixtures | Test setup and teardown |
| Ollama | Local AI model execution |
| Qwen 2.5 (3B) | AI-assisted failure analysis |
| GitHub Actions | Continuous integration |
| Git | Version control |
| HTML Reporter | Test execution reports |

---

## 2. Framework Architecture

The framework separates test scripts, page objects, API utilities, fixtures, test data, and AI utilities to improve code readability and maintainability.

### Key design principles

- Page Object Model (POM)
- Reusable methods and locators
- Separation of test logic from page interactions
- Custom fixtures for setup and teardown
- Positive and negative test scenarios
- Automatic waiting and web-first assertions
- AI-assisted failure investigation
- CI/CD integration
- Test execution reports and failure artifacts

---

## 3. Project Structure

```text
playwright-ai-automation/
│
├── .github/
│   └── workflows/               # GitHub Actions CI workflow
│
├── api/                        # API-related utilities
│
├── pages/
│   ├── HomePage.ts
│   ├── ProductsPage.ts
│   ├── ProductDetailsPage.ts
│   └── CartPage.ts
│
├── tests/
│   ├── ui/
│   │   ├── home.spec.ts
│   │   ├── products.spec.ts
│   │   ├── product-search.spec.ts
│   │   ├── product-details.spec.ts
│   │   └── add-to-cart.spec.ts
│   │
│   ├── api/
│   │   ├── brands-api.spec.ts
│   │   ├── products-api.spec.ts
│   │   ├── search-product-api.spec.ts
│   │   ├── search-product-negative.spec.ts
│   │   ├── account-crud.spec.ts
│   │   ├── ai-analyzer.spec.ts
│   │   └── ai-failure-demo.spec.ts
│   │
│   ├── fixtures/
│   │   └── baseTest.ts
│   │
│   └── learning-examples/
│       └── retry-ai-demo.spec.ts
│
├── utils/
│   └── AIAnalyzer.ts
│
├── test-data/
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

---

## 4. UI Test Automation

UI automation is implemented using Playwright with TypeScript and the Page Object Model.

### Automated scenarios

| Test scenario | Validation |
|---|---|
| Home page | Page availability and navigation |
| Products page | Product listing |
| Product search | Search functionality and results |
| Product details | Product information validation |
| Add to cart | Product addition and cart validation |

### Playwright features implemented

- `page.goto()`
- `getByRole()`
- CSS locators
- Locator filtering
- Auto-waiting
- Web-first assertions
- `toBeVisible()`
- `toHaveText()`
- `toHaveCount()`
- Test retries
- Screenshots
- Trace recording
- Video recording
- Page Object Model

### Example test

```typescript
import { test, expect } from '@playwright/test';

test('Verify home page title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Automation Exercise/);
});
```

This is an illustrative example of the framework's test style.

### Page Object Model

The Page Object Model separates page locators and reusable methods from test specifications.

**Benefits:**

- Reduces code duplication
- Improves maintainability
- Simplifies locator updates
- Improves readability
- Encourages reusable test components

---

## 5. API Test Automation

API automation is implemented using Playwright's built-in `APIRequestContext`, eliminating the need for a separate API testing library.

### API scenarios

| API | Test coverage |
|---|---|
| Products API | Retrieve products |
| Brands API | Retrieve brands |
| Search Product API | Positive search validation |
| Search Product API | Negative search validation |
| User Account API | Complete CRUD lifecycle |

### CRUD operations

| Operation | HTTP Method |
|---|---|
| Create account | POST |
| Retrieve account | GET |
| Update account | PUT |
| Delete account | DELETE |

### API validation

- HTTP status code validation
- Application-level response code validation
- JSON response validation
- Response content validation
- Positive and negative scenarios
- Dynamic test data generation
- Test data cleanup using `finally`
- Account lifecycle validation

The negative search scenario also demonstrates that an API can return HTTP status `200` while the application response contains an error code.

---

## 6. Custom Fixtures

The framework uses Playwright's `test.extend()` to create custom fixtures.

### Purpose

- Centralize common setup and teardown
- Reduce repetitive code
- Reuse common test functionality
- Support AI failure analysis
- Keep individual tests focused on validation

### Fixture lifecycle

```text
Fixture Setup
     ↓
await use()
     ↓
Test Execution
     ↓
Fixture Teardown
```

The custom fixture helps integrate failure analysis into the test lifecycle without changing the original test result.

---

## 7. AI-Assisted Failure Analysis

The framework integrates a locally hosted Large Language Model using **Ollama and Qwen 2.5:3B** to analyze failed test executions.

### AI integration architecture

```text
Playwright Test Execution
           │
           ▼
       Test Failure
           │
           ▼
     Retry Execution
           │
           ▼
    Final Test Failure
           │
           ▼
      Custom Fixture
           │
           ▼
      AIAnalyzer.ts
           │
           ▼
       Ollama API
           │
           ▼
       Qwen 2.5:3B
           │
           ▼
     Failure Analysis
           │
           ▼
   Playwright Attachment
```

### AI analysis includes

- Probable root cause
- Reason for failure
- Suggested investigation
- Recommended fix

### AI implementation features

- Local LLM integration
- Ollama REST API communication
- Qwen 2.5:3B model
- Structured prompts
- Low-temperature response generation
- Configurable request timeout
- Graceful error handling
- Analysis attached to test reports
- Analysis triggered after the final failed attempt for retry-enabled tests

### Important design principle

**AI assists debugging but does not determine the test result.**

- A failed test remains failed.
- A passed test does not require AI failure analysis.
- AI service failures should not replace the original test failure.
- Normal test execution should not depend on AI availability.
- Local AI integration avoids requiring an external cloud AI service.

### AI configuration

| Parameter | Value |
|---|---|
| Model | qwen2.5:3b |
| Temperature | 0.2 |
| Maximum predicted tokens | 250 |
| Request timeout | 60 seconds |
| Streaming | Disabled |
| Default execution | Local Ollama |

---

## 8. Playwright Configuration

The framework uses centralized configuration through `playwright.config.ts`.

| Configuration | Implementation |
|---|---|
| Test framework | Playwright Test |
| Language | TypeScript |
| Browser | Chromium |
| Device profile | Desktop Chrome |
| Base URL | https://automationexercise.com |
| Test timeout | 90 seconds |
| Default retries | 2 |
| Parallel execution support | Enabled |
| Reporter | HTML |
| Failure trace | Retained |
| Failure screenshot | Captured |
| Failure video | Retained |

Individual test suites can override retry behavior when required, such as the account CRUD scenario.

### Retry mechanism

With `retries: 2`, a test can execute a maximum of three times:

```text
Attempt 1: Initial execution
Attempt 2: First retry
Attempt 3: Final retry
```

AI failure analysis is intended to execute after the final unsuccessful attempt rather than after every intermediate failure.

---

## 9. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- VS Code or another code editor
- Ollama (optional, for local AI analysis)

### Step 1: Clone the repository

```bash
git clone https://github.com/AKSenthil01/playwright-ai-automation.git
```

### Step 2: Navigate to the project

```bash
cd playwright-ai-automation
```

### Step 3: Install dependencies

```bash
npm ci
```

### Step 4: Install the Chromium browser

```bash
npx playwright install chromium
```

---

## 10. Test Execution

### Run UI tests

```bash
npm run test:ui
```

### Run API tests

```bash
npm run test:api
```

### Run CI test suite locally

```bash
npm run test:ci
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests using Playwright UI mode

```bash
npx playwright test --ui
```

### Run a specific test file

```bash
npx playwright test tests/ui/product-search.spec.ts
```

### Run tests with a single worker

```bash
npx playwright test --workers=1
```

Using a single worker helps reduce interference between tests that interact with a shared external application.

---

## 11. Ollama Setup

Ollama is optional for normal UI and API automation and is required for local AI-assisted failure analysis.

### Step 1: Install Ollama

Download and install Ollama from:

https://ollama.com/

### Step 2: Pull the AI model

```bash
ollama pull qwen2.5:3b
```

### Step 3: Start the Ollama service

```bash
ollama serve
```

The default Ollama API endpoint is:

```text
http://localhost:11434/api/generate
```

### Step 4: Verify the installed model

```bash
ollama list
```

The framework can communicate with the local Ollama service to request structured failure analysis.

---

## 12. Test Reports and Debugging

Playwright generates an interactive HTML report containing test execution details.

### Open the HTML report

```bash
npx playwright show-report
```

### Debugging artifacts

| Artifact | Purpose |
|---|---|
| HTML report | Execution summary and test details |
| Screenshot | Visual state at failure |
| Trace | Detailed execution investigation |
| Video | Recorded browser interaction |
| AI analysis attachment | Suggested failure investigation |

### Trace Viewer

Playwright Trace Viewer helps investigate:

- Failed actions
- Locator issues
- DOM snapshots
- Action execution timeline
- Network activity
- Browser console information
- Assertion failures

To open a trace file:

```bash
npx playwright show-trace path/to/trace.zip
```

Replace the path with the actual generated trace file.

---

## 13. GitHub Actions – CI/CD Integration

The framework is integrated with GitHub Actions to support automated test execution.

### Workflow triggers

- Push to the `main` branch
- Pull request targeting the `main` branch

### CI execution flow

```text
Code Push / Pull Request
           │
           ▼
   GitHub Actions Trigger
           │
           ▼
   Temporary Ubuntu Runner
           │
           ▼
    Repository Checkout
           │
           ▼
       Node.js Setup
           │
           ▼
    Dependency Installation
           │
           ▼
    Chromium Installation
           │
           ▼
     Playwright Execution
           │
           ▼
   Test Reports and Artifacts
```

### CI implementation

- Temporary Ubuntu runner
- Node.js 24 setup
- Dependency installation using `npm ci`
- Chromium installation with required dependencies
- Automated CI test execution
- HTML report and test-result artifact upload
- Artifact retention for 14 days

The CI command excludes designated AI analysis and demo tests so that normal automated execution does not depend on a locally installed Ollama service.

After execution, the temporary runner is removed, while uploaded artifacts remain available according to the configured retention period.

---

## 14. Test Execution Results

The following results were observed during local execution of the regular UI and API test suites.

| Test suite | Result |
|---|---:|
| UI tests | 5 passed |
| API tests | 5 passed |
| Total | 10 passed |
| Failed | 0 |

These results represent a local execution snapshot and do not imply that every optional AI demo or every future CI execution has passed.

---

## 15. Framework Highlights

- UI and API automation in a single framework
- Playwright with TypeScript
- Page Object Model
- Reusable page classes
- Custom fixtures
- REST API automation
- CRUD operations
- Positive and negative testing
- Dynamic test data
- Cleanup and exception handling
- Retry mechanism
- AI-assisted failure investigation
- Local LLM integration
- HTML reports
- Trace, screenshot, and video artifacts
- GitHub Actions CI/CD integration

---

## 16. Future Enhancements

- Docker-based execution
- Cross-browser testing
- Environment-based configuration
- Enhanced test data management
- Authentication and storage state management
- Additional reusable API utilities
- Remote AI service integration for CI
- Expanded reporting
- Additional end-to-end scenarios

---

## 17. Application Under Test

**Website:** https://automationexercise.com/

Automation Exercise is used as a practice application for demonstrating UI automation, API validation, test framework design, and CI/CD integration.

---

## 18. Author

**Senthil Kumar**

QA Automation Engineer | Playwright | TypeScript | API Testing | AI-Assisted Test Automation

**GitHub Repository:**  
https://github.com/AKSenthil01/playwright-ai-automation