# Playwright AI Automation

A UI and API test automation framework built using **Playwright and TypeScript**, demonstrating modern automation practices, reusable architecture, API testing, CI/CD integration, and AI-assisted test failure analysis.

## Project Overview

This project automates web application workflows and API scenarios using Playwright Test.

It demonstrates how UI automation, API automation, reusable test components, CI/CD pipelines, Docker, and AI-assisted failure analysis can be combined in a single automation framework.

**Application under test:** [Automation Exercise](https://automationexercise.com/)

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright Test | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Page Object Model (POM) | Maintainable UI test architecture |
| APIRequestContext | API testing |
| Ollama – Qwen 2.5:3B | AI-assisted failure analysis |
| Docker | Containerization |
| Docker Compose | Container orchestration |
| GitHub Actions | CI/CD automation |
| HTML Reporter | Test execution reports |

## Key Features

### 1. UI Automation

- Automated web application workflows using Playwright.
- Implemented Page Object Model (POM).
- Created reusable page classes and locators.
- Used Playwright locators and web-first assertions.
- Covered home page, product listing, product search, product details, and add-to-cart workflows.
- Configured screenshots, videos, and traces for failed tests.

### 2. API Automation

- Implemented API testing using Playwright `APIRequestContext`.
- Created a reusable API module in `api/ProductApi.ts`.
- Covered GET, POST, PUT, and DELETE operations.
- Automated product and brand API validation.
- Included positive and negative API scenarios.
- Validated response status codes and response data.
- Implemented account CRUD testing with test data cleanup.

### 3. Custom Fixtures

- Implemented reusable custom fixtures using `test.extend()`.
- Organized test setup and teardown operations.
- Integrated failure-analysis functionality into the test framework through `tests/fixtures/baseTest.ts`.

### 4. AI-Powered Failure Analysis

- Integrated Ollama with the Qwen 2.5:3B model.
- Implemented AI analysis logic in `utils/AIAnalyzer.ts`.
- Sends failed test information for AI-assisted analysis.
- Generates probable root cause, investigation suggestions, and possible fixes.
- Attaches the AI analysis to the Playwright test report.
- Runs analysis after the final failed test attempt.
- AI analysis does not change the original test result.

### 5. Docker Integration

- Included a `Dockerfile` for container image configuration.
- Used `docker-compose.yml` to define the container-based execution environment.
- Included `.dockerignore` to exclude unnecessary files from the Docker build context.

### 6. CI/CD Integration

- Integrated the framework with GitHub Actions.
- Configured automated test execution on pushes and pull requests to the main branch.
- Installs Node.js dependencies and Playwright browsers in the CI runner.
- Excludes local Ollama-dependent AI demonstration tests from the regular CI test command.
- Publishes Playwright HTML reports and test-result artifacts.

## Project Structure

```text
playwright-ai-automation/
│
├── .github/
│   └── workflows/
│
├── api/
│   └── ProductApi.ts
│
├── pages/
│   ├── CartPage.ts
│   ├── HomePage.ts
│   ├── ProductDetailsPage.ts
│   └── ProductsPage.ts
│
├── tests/
│   ├── api/
│   ├── fixtures/
│   │   └── baseTest.ts
│   ├── learning-examples/
│   │   └── retry-ai-demo.spec.ts
│   └── ui/
│
├── utils/
│   └── AIAnalyzer.ts
│
├── test-data/
├── test-results/
├── playwright-report/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Prerequisites

- Node.js 24
- npm
- Git
- Docker Desktop (for Docker-based execution)
- Ollama (only when running the local AI failure-analysis functionality)

## Installation

Clone the repository:

```bash
git clone https://github.com/AKSenthil01/playwright-ai-automation.git
```

Navigate to the project directory:

```bash
cd playwright-ai-automation
```

Install dependencies:

```bash
npm ci
```

Install Playwright Chromium:

```bash
npx playwright install chromium
```

## Running Tests

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run the regular CI test suite:

```bash
npm run test:ci
```

## Test Reporting and Debugging

The framework is configured to generate Playwright HTML reports.

To view the report:

```bash
npx playwright show-report
```

For debugging failed tests, Playwright trace files can be inspected using:

```bash
npx playwright show-trace <trace-file-path>
```

Screenshots, videos, and traces are retained according to the project configuration.

## AI Failure Analysis Setup

The AI failure-analysis functionality uses a locally running Ollama service.

Default configuration:

- Endpoint: `http://localhost:11434/api/generate`
- Model: `qwen2.5:3b`

The AI integration is intended for local failure-analysis demonstrations and is not required for the regular CI test suite.

## CI/CD Workflow

GitHub Actions is configured to:

1. Trigger on pushes and pull requests to the main branch.
2. Check out the repository.
3. Set up Node.js.
4. Install npm dependencies.
5. Install Playwright Chromium and required dependencies.
6. Execute the regular UI and API test suite.
7. Upload test reports and test-result artifacts.

## Sample Test Execution

Latest verified local regular test execution:

- UI tests: 5 passed
- API tests: 5 passed
- Total: 10 passed

*This result represents a local execution, not a claim of a successful GitHub Actions run.*

## Learning and Demonstration Objectives

This project demonstrates practical knowledge of:

- Playwright with TypeScript
- UI and API automation
- Page Object Model
- Custom fixtures
- API CRUD operations
- Test data management and cleanup
- Retry mechanisms
- Debugging and reporting
- Docker and Docker Compose
- GitHub Actions CI/CD
- AI-assisted test failure analysis

## Author

**A K Senthil Kumar**

Senior QA Engineer | Playwright | TypeScript | UI/API Automation | Embedded Systems

- GitHub: [AKSenthil01](https://github.com/AKSenthil01)
