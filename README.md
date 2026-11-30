# saucedemo-playwright

End-to-end test suite for [saucedemo.com](https://www.saucedemo.com), written in **Playwright + TypeScript** using the **Page Object Model**.

![Playwright Tests](https://github.com/dejpav87/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

## Coverage

| Area | Scenarios |
|---|---|
| Login | valid login, locked-out user, wrong password, empty username/password (data-driven), logout + protected route |
| Inventory | product count, add/remove updates cart badge, sort by price and name |
| Network mocking | product images blocked with `page.route` — page stays usable |
| Checkout | full purchase with total check, required-field validation (data-driven) |
| API | home page and JS bundle are served (`request` fixture) |

Runs on **Chromium** and **Firefox**.

## Structure

```
data/        test data (users, customer)
pages/       page objects
tests/       specs + custom fixtures that inject page objects
.github/     GitHub Actions workflow
```

## Run locally

```bash
npm ci
npx playwright install chromium firefox
npm test
npm run report
```

## CI

Every push and pull request to `main` runs the suite in GitHub Actions. The HTML report is uploaded as a build artifact.
