import { expect } from '@playwright/test';

export class ActionWrapper {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async click(selector) {
    await this.page.click(selector);
  }

  async fill(selector, value) {
    await this.page.fill(selector, value);
  }

  async selectDropdown(selector, option) {
    await this.page.selectOption(selector, option);
  }

  async handlePopup(action = 'accept', promptText = '') {
    this.page.once('dialog', async dialog => {
      if (action === 'accept') {
        await dialog.accept(promptText);
      } else {
        await dialog.dismiss();
      }
    });
  }

  async scrollDown(pixels = 500) {
    await this.page.evaluate(y => window.scrollBy(0, y), pixels);
  }

  async waitForSelector(selector, options = {}) {
    await this.page.waitForSelector(selector, options);
  }

  async waitForTimeout(timeout) {
    await this.page.waitForTimeout(timeout);
  }
}
