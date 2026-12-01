import { test, expect } from '../fixtures/pages.js';
import { readFile } from 'node:fs/promises';

test('計分板備份下載成 JSON 檔', async ({ page, scoreBoardPage }) => {
  await scoreBoardPage.registerOverlayHandlers();
  await scoreBoardPage.open();
  await scoreBoardPage.openSettings();
  const downloadPromise = page.waitForEvent('download');
  await scoreBoardPage.saveBackupButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^owasp_juice_shop-\d{4}-\d{2}-\d{2}\.json$/);
  const downloadPath = await download.path();
  const backup = JSON.parse(await readFile(downloadPath, 'utf8'));
  expect(backup.version).toBe(1);
  expect(backup.language).toBe('en');
});
