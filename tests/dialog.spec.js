import { test, expect } from '../fixtures/pages.js';

// payload 裡同時有 " 和 `，外層用單引號包
const xssPayload = '<iframe src="javascript:alert(`xss`)">';

test('搜尋框 XSS 會跳出原生 alert', async ({ page, searchPage }) => {
  await searchPage.registerOverlayHandlers();
  await searchPage.goto('/');

  const dialogPromise = page.waitForEvent('dialog');
  await searchPage.search(xssPayload);
  const dialog = await dialogPromise;
  expect(dialog.type()).toBe('alert');
  expect(dialog.message()).toBe('xss');
  await dialog.accept();
  await expect(page.getByText('Search Results')).toBeVisible();
});
