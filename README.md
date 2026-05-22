# Jupiter Toys Automation Project

Playwright + TypeScript automation suite for the Jupiter Toys demo site.

## Tech Stack

- Playwright Test
- TypeScript
- Node.js + npm

## Project Structure

- `.github/workflows/playwright.yml` - CI workflow for Playwright test execution
- `pages/` - Page Object Model classes
- `tests/jupiter.spec.ts` - End-to-end test scenarios
- `playwright.config.ts` - Global Playwright configuration

## Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm

## Install

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run all tests in headless mode:

```bash
npm test
```

Run tests in headed mode (browser visible):

```bash
npm run test:headed
```

Run a specific test file:

```bash
npx playwright test tests/jupiter.spec.ts
```

Run tests with Playwright UI mode:

```bash
npx playwright test --ui
```

Recommendation: Run tests in UI Mode individually to better understand the flow for contact form submission and cart total verification.

```bash
npx playwright test --ui -g "Test Case 1: Verify contact form error validation and resolution"
npx playwright test --ui -g "Test Case 2 - Run"
npx playwright test --ui -g "Test Case 3: Verify shopping cart calculations"
```

## View Test Report

After a run, open the HTML report:

```bash
npm run report
```

## Notes

- Base URL is configured in `playwright.config.ts` as `https://jupiter.cloud.planittesting.com`.
- In CI (`CI=true`), config uses safer defaults:
  - `forbidOnly: true`
  - `retries: 2`
  - `workers: 1`
