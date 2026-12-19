const { BasePage } = require('./BasePage');

/**
 * Page Object for Cook Habibi Orders Page (/cook-habibi/orders).
 */
class CookHabibiOrdersPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.pageHeading = page.locator('h1, h2').first();
    this.orderCards = page.locator('[class*="order"], table tr');
  }

  /**
   * Open the Cook Habibi orders page.
   */
  async open() {
    await this.goto('/cook-habibi/orders');
  }
}

module.exports = { CookHabibiOrdersPage };
