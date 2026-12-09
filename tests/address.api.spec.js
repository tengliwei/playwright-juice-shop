import { test, expect } from '../fixtures/api.js';

test('帶 token 可以查地址清單，新帳號是空的', async ({ authRequest }) => {
  const response = await authRequest.get('/api/Addresss');
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.data).toHaveLength(0);
});

test('新增地址後，用 id 查得到同一筆', async ({ authRequest }) => {
  const address = {
    fullName: 'Test User',
    mobileNum: 912345678,
    zipCode: '100',
    streetAddress: 'No. 1, Main St',
    city: 'Taipei',
    state: 'Zhongzheng',
    country: 'Taiwan',
  };
  const createResponse = await authRequest.post('/api/Addresss', { data: address });
  await expect(createResponse).toBeOK();
  expect(createResponse.status()).toBe(201);
  const createBody = await createResponse.json();
  const id = createBody.data.id;
  const getResponse = await authRequest.get(`/api/Addresss/${id}`);
  await expect(getResponse).toBeOK();
  expect(getResponse.status()).toBe(200);
  const getBody = await getResponse.json();
  expect(getBody.data).toMatchObject(address);
});
