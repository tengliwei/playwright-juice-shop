import { test, expect } from '../fixtures/pages.js';

test('點 Bluesky 連結會開新分頁，原分頁留在 About Us', async ({ page, context, aboutPage }) => {
  await context.route(/^https:\/\/bsky\.app/, (route) =>
    route.fulfill({ body: '<title>假頁</title>', contentType: 'text/html; charset=utf-8' }),
  );
  await aboutPage.registerOverlayHandlers();
  await aboutPage.open();
  const popupPromise = page.waitForEvent('popup');
  await aboutPage.blueskyLink.click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL('https://bsky.app/profile/owasp-juice.shop');
  await expect(page).toHaveURL('/#/about');
  await expect(popup).toHaveTitle('假頁');
});
