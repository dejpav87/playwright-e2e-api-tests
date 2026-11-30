import { test, expect } from './fixtures';
import { toolshopApi } from '../../../data/toolshop';

test('search results in the UI match the API', async ({ request, catalogPage }) => {
  const api = await (await request.get(`${toolshopApi}/products/search`, { params: { q: 'hammer' } })).json();
  const expected = api.data.map((p: { name: string }) => p.name).sort();

  await catalogPage.open();
  await catalogPage.search('hammer');
  await expect(catalogPage.names).toHaveCount(expected.length);
  expect((await catalogPage.names.allTextContents()).map((n) => n.trim()).sort()).toEqual(expected);
});

test('search with no matches shows a message', async ({ catalogPage }) => {
  await catalogPage.open();
  await catalogPage.search('zzzz-no-such-tool');
  await expect(catalogPage.noResults).toBeVisible();
  await expect(catalogPage.names).toHaveCount(0);
});

test('products can be sorted by price low to high', async ({ catalogPage }) => {
  await catalogPage.open();
  const firstBefore = await catalogPage.names.first().textContent();
  await catalogPage.sort.selectOption('price,asc');
  await expect(catalogPage.names.first()).not.toHaveText(firstBefore!);
  const prices = await catalogPage.priceValues();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('catalog renders products returned by a mocked API', async ({ page, catalogPage }) => {
  await page.route(/api\.practicesoftwaretesting\.com\/products(\?.*)?$/, async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data = [{ ...body.data[0], name: 'Mocked Super Hammer', price: 999.99 }];
    body.total = 1;
    await route.fulfill({ response, json: body });
  });

  await catalogPage.open();
  await expect(catalogPage.names).toHaveText(['Mocked Super Hammer']);
  await expect(catalogPage.prices).toHaveText(['$999.99']);
});
