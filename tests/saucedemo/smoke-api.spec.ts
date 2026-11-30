import { test, expect } from '@playwright/test';

test('home page and app bundle are served', async ({ request }) => {
  const home = await request.get('/');
  expect(home.status()).toBe(200);
  expect(home.headers()['content-type']).toContain('text/html');

  const html = await home.text();
  const bundle = html.match(/<script[^>]+src="(\/[^"]+\.js)"/)?.[1];
  expect(bundle).toBeTruthy();

  const js = await request.get(bundle!);
  expect(js.ok()).toBeTruthy();
});
