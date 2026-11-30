import { test, expect } from '@playwright/test';

test('products are paginated', async ({ request }) => {
  const response = await request.get('/products', { params: { page: 1 } });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toMatchObject({ current_page: 1, per_page: 9, from: 1, to: 9 });
  expect(body.data).toHaveLength(9);
  expect(body.last_page).toBe(Math.ceil(body.total / body.per_page));
  for (const product of body.data) {
    expect(product).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
      category: { name: expect.any(String) },
      brand: { name: expect.any(String) },
    });
  }
});

test('page beyond the last returns no products', async ({ request }) => {
  const body = await (await request.get('/products', { params: { page: 999 } })).json();
  expect(body.data).toEqual([]);
});

test('products can be sorted by price ascending', async ({ request }) => {
  const body = await (await request.get('/products', { params: { sort: 'price,asc' } })).json();
  const prices = body.data.map((p: { price: number }) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('search returns only matching products', async ({ request }) => {
  const body = await (await request.get('/products/search', { params: { q: 'hammer' } })).json();
  expect(body.data.length).toBeGreaterThan(0);
  for (const product of body.data) {
    expect(product.name.toLowerCase()).toContain('hammer');
  }
});

test('products can be filtered by category', async ({ request }) => {
  const categories = await (await request.get('/categories')).json();
  const hammer = categories.find((c: { slug: string }) => c.slug === 'hammer');

  const body = await (await request.get('/products', { params: { by_category: hammer.id } })).json();
  expect(body.total).toBeGreaterThan(0);
  for (const product of body.data) {
    expect(product.category.name).toBe('Hammer');
  }
});

test('single product matches the list entry', async ({ request }) => {
  const [first] = (await (await request.get('/products')).json()).data;
  const response = await request.get(`/products/${first.id}`);
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: first.id, name: first.name, price: first.price });
});

test('unknown product returns 404', async ({ request }) => {
  const response = await request.get('/products/does-not-exist');
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ message: 'Requested item not found' });
});
