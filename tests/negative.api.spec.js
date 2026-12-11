import { test, expect } from '../fixtures/api.js';

test('沒帶 token 查地址清單回 401', async ({ request }) => {
  const response = await request.get('/api/Addresss');
  expect(response.status()).toBe(401);
});

const address = {
  fullName: 'Test User',
  mobileNum: 912345678,
  zipCode: '100',
  streetAddress: 'No. 1, Main St',
  city: 'Taipei',
  state: 'Zhongzheng',
  country: 'Taiwan',
};

test('zipCode 超過 8 字新增地址回 400，且沒有存進去', async ({ authRequest }) => {
  const postResponse = await authRequest.post('/api/Addresss', { data: { ...address, zipCode: '123456789' } });
  expect(postResponse.status()).toBe(400);
  const postBody = await postResponse.json();
  expect(postBody.errors).toHaveLength(1);
  expect(postBody.errors[0].field).toBe('zipCode');
  const getResponse = await authRequest.get('/api/Addresss');
  const getBody = await getResponse.json();
  expect(getBody.data).toHaveLength(0);
});
