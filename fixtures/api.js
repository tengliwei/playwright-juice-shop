import { test as base, expect } from './pages.js';

export const test = base.extend({
  /**
   * 用新帳號登入，交出 token 和購物車編號 bid
   * @param {{
   *   request: import('@playwright/test').APIRequestContext,
   *   newUser: { email: string, password: string }
   * }} fixtures
   * @param {(value: { token: string, bid: number }) => Promise<void>} use
   */
  authSession: async ({ request, newUser }, use) => {
    const loginResponse = await request.post('/rest/user/login', {
      data: { email: newUser.email, password: newUser.password },
    });
    await expect(loginResponse).toBeOK();
    const body = await loginResponse.json();
    const token = body.authentication.token;
    const bid = body.authentication.bid;
    await use({ token, bid });
  },

  /**
   * 建立每次請求都自動帶 Authorization 標頭的 APIRequestContext，token 來自 authSession
   * @param {{
   *   playwright: import('@playwright/test').PlaywrightWorkerArgs['playwright'],
   *   baseURL: string,
   *   authSession: { token: string, bid: number }
   * }} fixtures
   * @param {(value: import('@playwright/test').APIRequestContext) => Promise<void>} use
   */
  authRequest: async ({ playwright, baseURL, authSession }, use) => {
    const context = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { Authorization: `Bearer ${authSession.token}` },
    });
    await use(context);
    await context.dispose();
  },
});

export { expect };
