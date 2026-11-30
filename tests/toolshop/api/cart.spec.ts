import { test, expect, APIRequestContext } from '@playwright/test';

async function createCart(request: APIRequestContext) {
  const response = await request.post('/carts');
  expect(response.status()).toBe(201);
  return (await response.json()).id as string;
}

async function findProduct(request: APIRequestContext, query: string) {
  return (await (await request.get('/products/search', { params: { q: query } })).json()).data[0];
}

test('product can be added to and removed from a cart', async ({ request }) => {
  const cartId = await createCart(request);
  const product = await findProduct(request, 'claw hammer');

  const add = await request.post(`/carts/${cartId}`, { data: { product_id: product.id, quantity: 2 } });
  expect(add.status()).toBe(200);

  const cart = await (await request.get(`/carts/${cartId}`)).json();
  expect(cart.cart_items).toHaveLength(1);
  expect(cart.cart_items[0]).toMatchObject({ product_id: product.id, quantity: 2 });

  const remove = await request.delete(`/carts/${cartId}/product/${product.id}`);
  expect(remove.status()).toBe(204);
  expect((await (await request.get(`/carts/${cartId}`)).json()).cart_items).toEqual([]);
});

test('only one Thor Hammer is allowed per cart', async ({ request }) => {
  const cartId = await createCart(request);
  const thor = await findProduct(request, 'thor hammer');

  const response = await request.post(`/carts/${cartId}`, { data: { product_id: thor.id, quantity: 2 } });
  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({ message: 'You can only have one Thor Hammer in the cart.' });
});
