import { BasePage } from './BasePage.js';

/**
 * 關於我們頁面物件：負責打開 About Us
 */
export class AboutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.blueskyLink = page.getByRole('link', { name: 'Visit our BlueSky page' });
  }

  /** 打開 About Us 頁 */
  async open() {
    await this.goto('/#/about');
  }
}
