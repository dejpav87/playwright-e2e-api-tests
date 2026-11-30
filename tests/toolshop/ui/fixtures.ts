import { test as base, expect } from '../fixtures';
import { LoginPage } from '../../../pages/toolshop/LoginPage';
import { CatalogPage } from '../../../pages/toolshop/CatalogPage';
import { ProductPage } from '../../../pages/toolshop/ProductPage';

type Pages = {
  loginPage: LoginPage;
  catalogPage: CatalogPage;
  productPage: ProductPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  catalogPage: async ({ page }, use) => use(new CatalogPage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
});

export { expect };
