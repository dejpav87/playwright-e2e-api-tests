import { defineConfig, devices } from '@playwright/test';
import { toolshopApi } from './data/toolshop';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github']] : [['html', { open: 'never' }], ['list']],
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'saucedemo-chromium',
      testDir: './tests/saucedemo',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'saucedemo-firefox',
      testDir: './tests/saucedemo',
      use: { ...devices['Desktop Firefox'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'toolshop-api',
      testDir: './tests/toolshop/api',
      use: { baseURL: toolshopApi },
    },
    {
      name: 'toolshop-ui',
      testDir: './tests/toolshop/ui',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://practicesoftwaretesting.com' },
    },
  ],
});
