import { test, expect } from '../fixtures/api.js';
import { addressResponseSchema, addressListResponseSchema } from '../schemas/address.js';

const address = {
  fullName: 'Test User',
  mobileNum: 912345678,
  zipCode: '100',
  streetAddress: 'No. 1, Main St',
  city: 'Taipei',
  state: 'Zhongzheng',
  country: 'Taiwan',
};

test('帶 token 可以查地址清單，新帳號是空的', async ({ authRequest }) => {
  const response = await authRequest.get('/api/Addresss');
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.data).toHaveLength(0);
});

test('新增地址後，用 id 查得到同一筆', async ({ authRequest }) => {
  const createResponse = await authRequest.post('/api/Addresss', { data: address });
  await expect(createResponse).toBeOK();
  expect(createResponse.status()).toBe(201);
  const createBody = await createResponse.json();
  const id = createBody.data.id;
  const getResponse = await authRequest.get(`/api/Addresss/${id}`);
  await expect(getResponse).toBeOK();
  expect(getResponse.status()).toBe(200);
  const getBody = await getResponse.json();
  expect(getBody).toMatchSchema(addressResponseSchema);
  expect(getBody.data).toMatchObject(address);
});

test('修改地址的 city，其他欄位不變', async ({ authRequest }) => {
  const createResponse = await authRequest.post('/api/Addresss', { data: address });
  await expect(createResponse).toBeOK();
  const createBody = await createResponse.json();
  const id = createBody.data.id;
  const putResponse = await authRequest.put(`/api/Addresss/${id}`, { data: { city: 'Kaohsiung' } });
  await expect(putResponse).toBeOK();
  expect(putResponse.status()).toBe(200);
  const getResponse = await authRequest.get(`/api/Addresss/${id}`);
  await expect(getResponse).toBeOK();
  expect(getResponse.status()).toBe(200);
  const getBody = await getResponse.json();
  expect(getBody.data).toMatchObject({ ...address, city: 'Kaohsiung' });
});

test('刪除地址後，清單裡就沒有它', async ({ authRequest }) => {
  const createResponse = await authRequest.post('/api/Addresss', { data: address });
  await expect(createResponse).toBeOK();
  const createBody = await createResponse.json();
  const id = createBody.data.id;
  const beforeResponse = await authRequest.get(`/api/Addresss`);
  await expect(beforeResponse).toBeOK();
  const beforeBody = await beforeResponse.json();
  expect(beforeBody.data).toHaveLength(1);
  expect(beforeBody).toMatchSchema(addressListResponseSchema);
  const deleteResponse = await authRequest.delete(`/api/Addresss/${id}`);
  await expect(deleteResponse).toBeOK();
  expect(deleteResponse.status()).toBe(200);
  const afterResponse = await authRequest.get(`/api/Addresss`);
  await expect(afterResponse).toBeOK();
  const afterBody = await afterResponse.json();
  expect(afterBody.data).toHaveLength(0);
});
