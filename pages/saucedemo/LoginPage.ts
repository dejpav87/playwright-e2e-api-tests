import { Locator, Page } from '@playwright/test';
import { password } from '../../data/saucedemo';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, pass = password) {
    await this.username.fill(username);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
