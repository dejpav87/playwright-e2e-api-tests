# Playwright E2E + API test suite

End-to-end and API tests written in **Playwright + TypeScript** with the **Page Object Model**, against two public demo applications:

- [saucedemo.com](https://www.saucedemo.com) â€” UI-only shop
- [practicesoftwaretesting.com](https://practicesoftwaretesting.com) (Toolshop) â€” shop with a public REST API ([api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com))

![Playwright Tests](https://github.com/dejpav87/playwright-e2e-api-tests/actions/workflows/playwright.yml/badge.svg)

## Coverage

### Sauce Demo (Chromium + Firefox)

| Area | Scenarios |
|---|---|
| Login | valid login, locked-out user, wrong password, empty username/password (data-driven), logout + protected route |
| Inventory | product count, add/remove updates cart badge, sort by price and name |
| Network | product images blocked with `page.route` â€” page stays usable |
| Checkout | full purchase with total check, required-field validation (data-driven) |
| Smoke | home page and JS bundle are served |

### Toolshop API

| Area | Scenarios |
|---|---|
| Products | pagination metadata and schema, out-of-range page, sort by price, search, filter by category, get by id, 404 |
| Users | register â†’ login â†’ `/users/me`, password never returned, duplicate email (409), required fields (422), wrong password (401), missing token (401) |
| Cart | create cart, add / read / remove item, business rule: only one Thor Hammer per cart (400) |

### Toolshop UI (Chromium)

| Area | Scenarios |
|---|---|
| Auth | user created via API logs in through the UI, wrong password error, session injected from an API token (no login form) |
| Catalog | UI search results equal API search results, empty search message, sort by price, **UI rendering a mocked API response** |
| Product | product page matches API data, add to cart updates the counter |

Every Toolshop test that needs an account registers a fresh user through the API (`user` fixture), so tests are independent and can run in parallel.

Toolshop sits behind Cloudflare and sometimes shows a bot check to CI runners. The suite does not try to get past it: when the check appears, the affected test is reported as skipped with that reason.

## Structure

```
data/                 test data and user factory
pages/saucedemo/      Sauce Demo page objects
pages/toolshop/       Toolshop page objects
tests/saucedemo/      Sauce Demo specs + page fixtures
tests/toolshop/api/   Toolshop API specs
tests/toolshop/ui/    Toolshop UI specs + page fixtures
.github/workflows/    GitHub Actions
```

Playwright projects: `saucedemo-chromium`, `saucedemo-firefox`, `toolshop-api`, `toolshop-ui`.

## Run locally

```bash
npm ci
npx playwright install chromium firefox
npm test
npx playwright test --project=toolshop-api
npm run report
```

## CI

Every push and pull request to `main` runs the whole suite in GitHub Actions. The HTML report is uploaded as a build artifact.
