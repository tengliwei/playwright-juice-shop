import { test, expect } from '../fixtures/pages.js';

test('商品 API 回空清單時，首頁沒有商品卡', async ({ page, searchPage }) => {
  await page.route(/\/rest\/products\/search\?q=/, (route) => route.fulfill({ json: { status: 'success', data: [] } }));
  const promise = page.waitForResponse((response) => response.url().includes('/rest/products/search?q='));
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  const response = await promise;
  const body = await response.json();
  expect(body.data).toHaveLength(0);
  await expect(searchPage.productCards).toHaveCount(0);
  await expect(searchPage.paginatorStatus).toHaveText('0 of 0');
});

test('商品 API 回 500 時，首頁不會壞，也沒有商品卡', async ({ page, searchPage }) => {
  await page.route(/\/rest\/products\/search\?q=/, (route) => route.fulfill({ status: 500 }));
  const promise = page.waitForResponse((response) => response.url().includes('/rest/products/search?q='));
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  const response = await promise;
  expect(response.status()).toBe(500);
  await expect(searchPage.productCards).toHaveCount(0);
});

test('商品 API 斷網時，首頁沒有商品卡', async ({ page, searchPage }) => {
  await page.route(/\/rest\/products\/search\?q=/, (route) => route.abort('internetdisconnected'));
  const requestfailedEvent = page.waitForEvent('requestfailed', (request) =>
    request.url().includes('/rest/products/search?q='),
  );
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  const request = await requestfailedEvent;
  expect(request.failure().errorText).toBe('net::ERR_INTERNET_DISCONNECTED');
  await expect(searchPage.productCards).toHaveCount(0);
});

test('商品 API 延遲時，等待中沒有商品，回應後才出現', async ({ page, searchPage }) => {
  const { promise: responseGate, resolve: releaseResponse } = Promise.withResolvers();
  const { promise: requestHeld, resolve: markRequestHeld } = Promise.withResolvers();
  await page.route(/\/rest\/products\/search\?q=/, async (route) => {
    markRequestHeld();
    await responseGate;
    await route.continue();
  });
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  await requestHeld;
  await expect(searchPage.paginatorStatus).toHaveText('0 of 0');
  await expect(searchPage.productCards).toHaveCount(0);
  releaseResponse();
  await expect(searchPage.productCards).not.toHaveCount(0);
});

test('商品 API 真回應被改掉一筆時，首頁顯示改過的商品，其他照舊', async ({ page, searchPage }) => {
  await page.route(/\/rest\/products\/search\?q=/, async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data[0].name = 'Mocked Apple Juice';
    body.data[0].price = 999.99;
    await route.fulfill({ response, json: body });
  });
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  await expect(searchPage.productCard('Mocked Apple Juice')).toContainText('999.99¤');
  await expect(searchPage.productCard('Apple Juice (1000ml)')).toHaveCount(0);
  await expect(searchPage.paginatorStatus).not.toHaveText('0 of 0');
});

test('商品 API 從 HAR 重播時，首頁顯示檔案裡的商品', async ({ page, searchPage }) => {
  await page.routeFromHAR('test-data/products.har', {
    url: /\/rest\/products\/search\?q=/,
  });
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  await expect(searchPage.productCard('HAR Apple Juice')).toBeVisible();
  await expect(searchPage.productCard('Apple Juice (1000ml)')).toHaveCount(0);
});

test('對照組：不攔截時，首頁有商品', async ({ searchPage }) => {
  await searchPage.registerOverlayHandlers();
  await searchPage.goto();
  await expect(searchPage.paginatorStatus).not.toHaveText('0 of 0');
});
