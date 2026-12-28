# Playwright AI Automation Framework

An end-to-end test automation framework built using **Playwright and TypeScript** for UI testing, API testing, and AI-assisted failure analysis.

The framework automates the [Automation Exercise](https://automationexercise.com/) web application and REST APIs, with a focus on maintainability, reusability, debugging, and continuous integration.

It also integrates a locally hosted Large Language Model (LLM) using **Ollama and Qwen 2.5:3B** to generate AI-assisted analysis when a test fails after exhausting its configured retries.

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API test automation |
| TypeScript | Test scripting |
| Node.js | Execution environment |
| Page Object Model | Reusable UI components |
| Playwright APIRequestContext | REST API testing |
| Custom Fixtures | Test setup, teardown, and AI integration |
| Ollama | Local AI model execution |
| Qwen 2.5 (3B) | AI-assisted failure analysis |
| Docker | Containerized test execution |
| Docker Compose | Multi-container orchestration |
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
- Docker-based execution
- Test execution reports and failure artifacts

---

## 3. Project Structure

```text
playwright-ai-automation/
|
|-- .github/
|   |-- workflows/                  # GitHub Actions CI workflow
|
|-- api/                            # API-related utilities
|
|-- pages/
|   |-- HomePage.ts
|   |-- ProductsPage.ts
|   |-- ProductDetailsPage.ts
|   |-- CartPage.ts
|
|-- tests/
|   |-- ui/
|   |   |-- home.spec.ts
|   |   |-- products.spec.ts
|   |   |-- product-search.spec.ts
|   |   |-- product-details.spec.ts
|   |   |-- add-to-cart.spec.ts
|   |
|   |-- api/
|   |   |-- brands-api.spec.ts
|   |   |-- products-api.spec.ts
|   |   |-- search-product-api.spec.ts
|   |   |-- search-product-negative.spec.ts
|   |   |-- account-crud.spec.ts
|   |   |-- ai-analyzer.spec.ts
|   |   |-- ai-failure-demo.spec.ts
|   |
|   |-- fixtures/
|   |   |-- baseTest.ts
|   |
|   |-- learning-examples/
|       |-- retry-ai-demo.spec.ts
|
|-- utils/
|   |-- AIAnalyzer.ts
|
|-- test-data/
|
|-- Dockerfile
|-- docker-compose.yml
|-- .dockerignore
|-- playwright.config.ts
|-- package.json
|-- package-lock.json
|-- README.md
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
     |
     v
  await use()
     |
     v
 Test Execution
     |
     v
Fixture Teardown
```

The AI failure-analysis fixture is configured as an automatic fixture (`auto: true`). Therefore, tests using the extended `test` object do not need to explicitly request it.

The fixture checks the test result and invokes AI analysis only when the test remains unsuccessful after its configured retries.

---

## 7. AI-Assisted Failure Analysis

The framework integrates a locally hosted Large Language Model using **Ollama and Qwen 2.5:3B** to analyze failed test executions.

### AI integration architecture

```text
Playwright Test Execution
           |
           v
       Test Failure
           |
           v
     Retry Execution
           |
           v
    Final Test Failure
           |
           v
      Custom Fixture
           |
           v
      AIAnalyzer.ts
           |
           v
       Ollama API
           |
           v
       Qwen 2.5:3B
           |
           v
     Failure Analysis
           |
           v
   Playwright Attachment
```

### AI analysis includes

1. Probable Root Cause
2. Why the Failure Occurred
3. Suggested Investigation Steps
4. Recommended Fix

### AI implementation features

- Local LLM integration
- Ollama REST API communication
- Qwen 2.5:3B model
- Structured prompts
- Low-temperature response generation
- Configurable request timeout
- Graceful error handling
- Analysis attached to Playwright test reports
- Analysis triggered after the final failed attempt for retry-enabled tests

### Important design principle

**AI assists debugging but does not determine the test result.**

- A failed test remains failed.
- A passed test does not require AI failure analysis.
- AI service failures should not replace the original test failure.
- Normal test execution does not depend on AI availability.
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

### Retry mechanism

With `retries: 2`, a test can execute a maximum of three times:

```text
Attempt 1: Initial execution
Attempt 2: First retry
Attempt 3: Final retry
```

The fixture checks:

- `testInfo.status`
- `testInfo.expectedStatus`
- `testInfo.retry`
- `testInfo.project.retries`

AI analysis is triggered when the actual test status differs from the expected status and the final configured retry has been reached.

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

## 12. Docker-Based Execution

The framework supports containerized execution using Docker and Docker Compose.

The Docker setup contains two services:

| Service | Purpose |
|---|---|
| `ollama` | Hosts the local Qwen 2.5:3B model |
| `playwright-tests` | Executes Playwright tests and requests AI failure analysis |

### Docker implementation

**Dockerfile**

- Uses the official Playwright v1.64.1 Noble image.
- Sets `/app` as the working directory.
- Installs dependencies using `npm ci`.
- Copies the project into the container.
- Sets `CI=true` by default.
- Executes the CI-compatible test command by default.

**Docker Compose**

- Starts the Ollama and Playwright services.
- Uses a persistent Docker volume for Ollama model data.
- Configures the Ollama API endpoint for communication between containers.
- Uses an Ollama health check.
- Makes Playwright wait until Ollama is healthy.
- Overrides the default Playwright command to execute the AI failure demonstration.

### Docker architecture

```text
             Docker Compose
                   |
          +--------+--------+
          |                 |
          v                 v
    Ollama Service    Playwright Service
          |                 |
          v                 v
     Qwen 2.5:3B       Playwright Tests
          |                 |
          +--------+--------+
                   |
                   v
          Ollama REST API
                   |
                   v
          AI Failure Analysis
                   |
                   v
           HTML Test Report
```

### Prerequisites

- Docker Desktop
- Docker Engine
- Docker Compose

### Step 1: Build the Playwright Docker image

Run from the project root:

```bash
docker build -t playwright-ai-automation:1.0 .
```

### Step 2: Start the Ollama service

```bash
docker compose up -d ollama
```

### Step 3: Download the model into the Ollama container

```bash
docker compose exec ollama ollama pull qwen2.5:3b
```

The model is stored in the persistent `ollama_data` volume. It does not need to be downloaded again when the same volume is retained.

### Step 4: Execute the AI failure demonstration

```bash
docker compose up --abort-on-container-exit --exit-code-from playwright-tests
```

Docker Compose starts the Playwright test service after the Ollama health check succeeds.

The demonstration executes:

```text
tests/learning-examples/retry-ai-demo.spec.ts
```

The test intentionally checks for a non-existent element to demonstrate the failure-analysis workflow.

### Step 5: Retrieve the HTML report

After the containers stop, copy the report from the Playwright container to the local project directory:

```bash
docker cp playwright-tests:/app/playwright-report ./playwright-report
```

### Step 6: Open the HTML report

```bash
npx playwright show-report ./playwright-report
```

The report contains the failed test execution details, retry information, failure artifacts, and the AI Failure Analysis attachment.

### Expected demonstration behavior

The intentional failure test is expected to finish as failed because the requested element does not exist.

However, the AI fixture should still:

1. Detect the final unsuccessful test attempt.
2. Capture the failure details.
3. Send the details to the Ollama API.
4. Receive the Qwen model's analysis.
5. Attach the analysis to the Playwright report.

**Important:** An exit code of `1` from this intentional failure demonstration is expected. It does not mean the AI integration failed.

### Docker implementation notes

- The Playwright image must be rebuilt when source files or dependencies change.
- Changes to `docker-compose.yml` alone do not require rebuilding the image.
- The Ollama model persists in the named Docker volume.
- The report is copied from the container because the current Compose configuration does not mount the report directory to the Windows host.
- Retrieve the report before removing the stopped Playwright container.

---

## 13. Test Reports and Debugging

Playwright generates an interactive HTML report containing test execution details.

### Open the HTML report

```bash
npx playwright show-report
```

For the Docker demonstration, use the copied report directory:

```bash
npx playwright show-report ./playwright-report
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

## 14. GitHub Actions - CI/CD Integration

The framework is integrated with GitHub Actions to support automated test execution.

### Workflow triggers

- Push to the `main` branch
- Pull request targeting the `main` branch

### CI execution flow

```text
Code Push / Pull Request
           |
           v
   GitHub Actions Trigger
           |
           v
   Temporary Ubuntu Runner
           |
           v
    Repository Checkout
           |
           v
       Node.js Setup
           |
           v
    Dependency Installation
           |
           v
    Chromium Installation
           |
           v
     Playwright Execution
           |
           v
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

The CI command excludes designated AI analysis and demonstration tests so that normal automated execution does not depend on a locally installed Ollama service.

The custom fixture also checks the `CI` environment variable and skips local Ollama failure analysis when running in GitHub Actions.

After execution, the temporary runner is removed, while uploaded artifacts remain available according to the configured retention period.

---

## 15. Test Execution Results

The following results were observed during local execution of the regular UI and API test suites.

| Test suite | Result |
|---|---:|
| UI tests | 5 passed |
| API tests | 5 passed |
| Total | 10 passed |
| Failed | 0 |

These results represent a local execution snapshot and do not imply that every optional AI demonstration or every future CI execution has passed.

The separate Docker AI failure demonstration was also executed successfully as a diagnostic workflow. Its intentional assertion failure remained failed, and the AI analysis was attached to the HTML report.

---

## 16. Framework Highlights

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
- Ollama REST API communication
- Docker and Docker Compose
- HTML reports
- Trace, screenshot, and video artifacts
- GitHub Actions CI/CD integration

---

## 17. Future Enhancements

- Cross-browser testing
- Environment-based configuration
- Enhanced test data management
- Authentication and storage state management
- Additional reusable API utilities
- Remote AI service integration for CI
- Expanded reporting
- Additional end-to-end scenarios

---

## 18. Application Under Test

**Website:** https://automationexercise.com/

Automation Exercise is used as a practice application for demonstrating UI automation, API validation, test framework design, and CI/CD integration.

---

## 19. Author

**Senthil Kumar**

QA Automation Engineer | Playwright | TypeScript | API Testing | AI-Assisted Test Automation

**GitHub Repository:**

https://github.com/AKSenthil01/playwright-ai-automation
