import { BasePage } from './BasePage.js';

/**
 * 記分板頁面物件：負責打開計分板與設定對話框
 */
export class ScoreBoardPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.settingsButton = page.getByRole('button', { name: 'Open additional settings dialog' });
    this.saveBackupButton = page.getByRole('dialog').getByRole('button', { name: 'Save Backup' });
  }

  /** 打開計分板 */
  async open() {
    await this.goto('/#/score-board');
  }

  /** 打開「Additional Score Board Settings」對話框 */
  async openSettings() {
    await this.settingsButton.click();
  }
}
