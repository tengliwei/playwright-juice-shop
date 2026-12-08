import { test, expect } from '../fixtures/api.js';

test('帶 token 可以查地址清單，新帳號是空的', async ({ authRequest }) => {
  const response = await authRequest.get('/api/Addresss');
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.data).toHaveLength(0);
});
