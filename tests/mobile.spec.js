import { test, expect } from '../fixtures/pages.js';
import { devices } from '@playwright/test';

const { defaultBrowserType, ...pixel7 } = devices['Pixel 7'];

test.describe('手機尺寸（Pixel 7）', () => {
  test.use(pixel7);

  test('帳號按鈕被藏起來，改從側邊選單進登入頁', async ({ page, basePage }) => {
    await basePage.registerOverlayHandlers();
    await basePage.goto();
    await expect(basePage.sidenavButton).toBeVisible();
    await expect(basePage.accountMenuButton).toBeHidden();
    await basePage.openSidenav();
    await basePage.sidenavLoginLink.click();
    await expect(page).toHaveURL('/#/login');
  });
});

test.describe('桌機對照組', () => {
  test('桌機尺寸帳號按鈕看得見', async ({ basePage }) => {
    await basePage.registerOverlayHandlers();
    await basePage.goto();
    await expect(basePage.accountMenuButton).toBeVisible();
  });
});
