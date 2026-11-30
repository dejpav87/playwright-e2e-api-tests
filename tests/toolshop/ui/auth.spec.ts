import { test, expect, skipOnBotCheck } from './fixtures';

test('user registered via API can log in through the UI', async ({ page, loginPage, user }) => {
  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await expect(page).toHaveURL(/\/account$/);
  await skipOnBotCheck(page, loginPage.pageTitle);
  await expect(loginPage.pageTitle).toHaveText('My account');
  await expect(loginPage.userMenu).toHaveText(`${user.first_name} ${user.last_name}`);
});

test('wrong password shows an error', async ({ page, loginPage, user }) => {
  await loginPage.open();
  await loginPage.login(user.email, 'wrong');
  await expect(loginPage.error).toHaveText('Invalid email or password');
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test('API token in local storage skips the login form', async ({ page, loginPage, user }) => {
  await page.addInitScript((token) => localStorage.setItem('auth-token', token), user.token);
  await page.goto('/account');
  await skipOnBotCheck(page, loginPage.pageTitle);
  await expect(loginPage.pageTitle).toHaveText('My account');
  await expect(loginPage.userMenu).toHaveText(`${user.first_name} ${user.last_name}`);
});
