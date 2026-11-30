import { test, expect } from './fixtures';
import { users, customer } from '../../data/saucedemo';

test.beforeEach(async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(users.standard);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Onesie');
  await inventoryPage.cartLink.click();
});

test('user can complete a purchase', async ({ page, checkoutPage, inventoryPage }) => {
  await expect(checkoutPage.cartItems).toHaveCount(2);
  await checkoutPage.start();
  await checkoutPage.fillInfo(customer);
  await expect(checkoutPage.subtotal).toHaveText('Item total: $37.98');
  await checkoutPage.finish();
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  await expect(inventoryPage.cartBadge).toBeHidden();
});

const missingFields = [
  { field: 'first name', info: { ...customer, firstName: '' }, error: 'First Name is required' },
  { field: 'last name', info: { ...customer, lastName: '' }, error: 'Last Name is required' },
  { field: 'postal code', info: { ...customer, postalCode: '' }, error: 'Postal Code is required' },
];

for (const { field, info, error } of missingFields) {
  test(`checkout requires ${field}`, async ({ checkoutPage }) => {
    await checkoutPage.start();
    await checkoutPage.fillInfo(info);
    await expect(checkoutPage.error).toContainText(error);
  });
}
