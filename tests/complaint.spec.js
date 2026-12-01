import { test, expect } from '../fixtures/pages.js';

test.beforeEach(async ({ page, loginPage, complaintPage, newUser }) => {
  await loginPage.registerOverlayHandlers();
  await loginPage.open();
  await loginPage.login(newUser.email, newUser.password);
  await expect(page).toHaveURL(/\/#\/search/);
  await complaintPage.open();
});

test('上傳合格的 PDF，檔案與客訴都送到伺服器', async ({ page, complaintPage }) => {
  const message = `complaint ${Date.now()}`;
  const pdf = { name: 'invoice.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') };

  const fileUploadResponse = page.waitForResponse((response) => response.url().includes('/file-upload'));
  const complaintResponse = page.waitForResponse((response) => response.url().includes('/api/Complaints'));
  await complaintPage.fillComplaint(message, pdf);
  await expect(complaintPage.submitButton).toBeEnabled();
  await complaintPage.submitButton.click();
  const uploadResult = await fileUploadResponse;
  expect(uploadResult.status()).toBe(204);
  const complaintResult = await complaintResponse;
  expect(complaintResult.status()).toBe(201);
  const body = await complaintResult.json();
  expect(body.data.message).toBe(message);
});

const invalidFiles = [
  { label: '檔案超過 100KB', file: { name: 'big.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(200_000) } },
  { label: '類型不是 PDF 或 ZIP', file: { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') } },
];

for (const { label, file } of invalidFiles) {
  test(label, async ({ complaintPage }) => {
    const message = `complaint ${Date.now()}`;
    await complaintPage.fillComplaint(message, file);
    await expect(complaintPage.submitButton, '不合格的檔案應該鎖住送出按鈕').toBeDisabled();
  });
}
