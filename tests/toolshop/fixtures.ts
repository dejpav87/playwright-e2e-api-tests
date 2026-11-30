import { test as base, expect } from '@playwright/test';
import { newUser, toolshopApi } from '../../data/toolshop';

type User = ReturnType<typeof newUser> & { token: string };

export const test = base.extend<{ user: User }>({
  user: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({ baseURL: toolshopApi });
    const user = newUser();
    expect((await api.post('/users/register', { data: user })).status()).toBe(201);
    const login = await api.post('/users/login', { data: { email: user.email, password: user.password } });
    expect(login.ok()).toBeTruthy();
    const { access_token } = await login.json();
    await use({ ...user, token: access_token });
    await api.dispose();
  },
});

export { expect };
