import { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly searchInput: Locator;
  readonly searchSubmit: Locator;
  readonly searchCaption: Locator;
  readonly sort: Locator;
  readonly names: Locator;
  readonly prices: Locator;
  readonly noResults: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByTestId('search-query');
    this.searchSubmit = page.getByTestId('search-submit');
    this.searchCaption = page.getByTestId('search-caption');
    this.sort = page.getByTestId('sort');
    this.names = page.getByTestId('product-name');
    this.prices = page.getByTestId('product-price');
    this.noResults = page.getByText('There are no products found.');
  }

  async open() {
    await this.page.goto('/');
    await this.names.first().waitFor();
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchSubmit.click();
    await this.searchCaption.waitFor();
  }

  async priceValues() {
    return (await this.prices.allTextContents()).map((p) => Number(p.replace('$', '')));
  }
}
