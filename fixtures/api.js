import { test as base, expect } from './pages.js';

export const test = base.extend({
  /**
   * 用新帳號登入拿到 token，建一個「每次請求都自動帶 Authorization 標頭」的 APIRequestContext
   * @param {{
   *   playwright: import('@playwright/test').PlaywrightWorkerArgs['playwright'],
   *   baseURL: string,
   *   request: import('@playwright/test').APIRequestContext,
   *   newUser: { email: string, password: string }
   * }} fixtures
   * @param {(value: import('@playwright/test').APIRequestContext) => Promise<void>} use
   */
  authRequest: async ({ playwright, baseURL, request, newUser }, use) => {
    const loginResponse = await request.post('/rest/user/login', {
      data: { email: newUser.email, password: newUser.password },
    });
    await expect(loginResponse).toBeOK();
    const body = await loginResponse.json();
    const token = body.authentication.token;
    const context = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` },
    });
    await use(context);
    await context.dispose();
  },
});

export { expect };
