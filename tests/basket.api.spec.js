import { test, expect } from '../fixtures/api.js';

const basketItem = { ProductId: 1, quantity: 2 };

test('加商品進購物車後，查回購物車看得到該商品與數量', async ({ authRequest, authSession }) => {
  const postResponse = await authRequest.post('/api/BasketItems', {
    data: { ...basketItem, BasketId: authSession.bid },
  });
  expect(postResponse.status()).toBe(200);
  const getResponse = await authRequest.get(`/rest/basket/${authSession.bid}`);
  await expect(getResponse).toBeOK();
  const getBody = await getResponse.json();
  expect(getBody.data.Products).toHaveLength(1);
  expect(getBody.data.Products[0].BasketItem).toMatchObject(basketItem);
});
