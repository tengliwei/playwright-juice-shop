import { BasePage } from './BasePage.js';

/**
 * 客訴流程的頁面物件：負責新增訊息、選擇檔案及上傳
 */
export class ComplaintPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.messageInput = page.getByRole('textbox', { name: 'Field for entering the complaint' });
    this.fileInput = page.getByLabel('Input area for uploading a single invoice');
    this.submitButton = page.getByRole('button', { name: 'Button to send the complaint' });
  }
  
  /**
   * 打開客訴頁
   * @returns {Promise<void>}
   */
  async open() {
    await this.goto('/#/complain');
  }

  /**
   * 填客訴內容並附上檔案（不按送出）
   * @param {string} message - 客訴文字
   * @param {{ name: string, mimeType: string, buffer: Buffer }} file - 要上傳的檔案
   * @returns {Promise<void>}
   */
  async fillComplaint(message, file) {
    await this.messageInput.fill(message);
    await this.fileInput.setInputFiles(file);
  }
}
