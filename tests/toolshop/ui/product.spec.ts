import { test, expect } from './fixtures';
import { toolshopApi } from '../../../data/toolshop';

test('product page shows the data from the API', async ({ request, productPage }) => {
  const [product] = (await (await request.get(`${toolshopApi}/products`)).json()).data;

  await productPage.open(product.id);
  await expect(productPage.name).toHaveText(product.name);
  await expect(productPage.price).toHaveText(product.price.toFixed(2));
});

test('adding a product updates the cart counter', async ({ request, productPage }) => {
  const [product] = (await (await request.get(`${toolshopApi}/products`)).json()).data;

  await productPage.open(product.id);
  await productPage.increaseQuantity.click();
  await expect(productPage.quantity).toHaveValue('2');
  await productPage.addToCart.click();
  await expect(productPage.cartQuantity).toHaveText('2');
});
