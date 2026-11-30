import { test, expect } from './fixtures';
import { users } from '../../data/saucedemo';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
});

test('standard user can log in', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login(users.standard);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventoryPage.title).toHaveText('Products');
});

const invalidLogins = [
  { name: 'locked out user', username: users.lockedOut, password: undefined, error: 'Sorry, this user has been locked out.' },
  { name: 'wrong password', username: users.standard, password: 'wrong', error: 'Username and password do not match' },
  { name: 'empty username', username: '', password: undefined, error: 'Username is required' },
  { name: 'empty password', username: users.standard, password: '', error: 'Password is required' },
];

for (const { name, username, password, error } of invalidLogins) {
  test(`login fails: ${name}`, async ({ page, loginPage }) => {
    await loginPage.login(username, password);
    await expect(loginPage.error).toContainText(error);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
}

test('user can log out', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login(users.standard);
  await inventoryPage.logout();
  await expect(loginPage.loginButton).toBeVisible();
  await page.goto('/inventory.html');
  await expect(loginPage.error).toContainText('when you are logged in');
});
