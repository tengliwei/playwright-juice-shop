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

test('修改購物車商品數量，查回是新數量', async ({ authRequest, authSession }) => {
  const postResponse = await authRequest.post('/api/BasketItems', {
    data: { ...basketItem, BasketId: authSession.bid },
  });
  expect(postResponse.status()).toBe(200);
  const postBody = await postResponse.json();
  const itemId = postBody.data.id;
  const putResponse = await authRequest.put(`/api/BasketItems/${itemId}`, {
    data: { quantity: 5 },
  });
  expect(putResponse.status()).toBe(200);
  const getResponse = await authRequest.get(`/rest/basket/${authSession.bid}`);
  expect(getResponse.status()).toBe(200);
  const getBody = await getResponse.json();
  expect(getBody.data.Products[0].BasketItem).toMatchObject({ ...basketItem, quantity: 5 });
});

test('刪除購物車商品後，購物車是空的', async ({ authRequest, authSession }) => {
  const postResponse = await authRequest.post('/api/BasketItems', {
    data: { ...basketItem, BasketId: authSession.bid },
  });
  expect(postResponse.status()).toBe(200);
  const postBody = await postResponse.json();
  const itemId = postBody.data.id;
  const beforeResponse = await authRequest.get(`/rest/basket/${authSession.bid}`);
  expect(beforeResponse.status()).toBe(200);
  const beforeBody = await beforeResponse.json();
  expect(beforeBody.data.Products).toHaveLength(1);
  const deleteResponse = await authRequest.delete(`/api/BasketItems/${itemId}`);
  expect(deleteResponse.status()).toBe(200);
  const afterResponse = await authRequest.get(`/rest/basket/${authSession.bid}`);
  expect(afterResponse.status()).toBe(200);
  const afterBody = await afterResponse.json();
  expect(afterBody.data.Products).toHaveLength(0);
});
