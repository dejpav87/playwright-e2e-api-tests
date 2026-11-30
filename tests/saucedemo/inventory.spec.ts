import { test, expect } from './fixtures';
import { users } from '../../data/saucedemo';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login(users.standard);
});

test('shows 6 products', async ({ inventoryPage }) => {
  await expect(inventoryPage.items).toHaveCount(6);
});

test('adding and removing products updates the cart badge', async ({ inventoryPage }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.removeFromCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toBeHidden();
});

test('sorts products by price low to high', async ({ inventoryPage }) => {
  await inventoryPage.sort.selectOption('lohi');
  const prices = await inventoryPage.priceValues();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('sorts products by name Z to A', async ({ inventoryPage }) => {
  await inventoryPage.sort.selectOption('za');
  const names = await inventoryPage.names.allTextContents();
  expect(names).toEqual([...names].sort().reverse());
});

test('page still works when product images fail to load', async ({ page, inventoryPage }) => {
  await page.route('**/*.jpg', (route) => route.abort());
  await page.reload();
  const image = inventoryPage.item('Sauce Labs Backpack').getByRole('img');
  await expect(image).toBeVisible();
  expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(0);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
