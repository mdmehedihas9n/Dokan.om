const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Asia Shop & Search Results (/search).
 */
class ShopPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.productCards = page.locator('.aiz-card-box');
    this.productTitleLinks = page.locator('.aiz-card-box a.text-reset[href*="/product/"]');
  }

  /**
   * Open the shop listing page, optionally filtered by keyword.
   * @param {string} [keyword='']
   */
  async open(keyword = '') {
    const query = keyword ? `?keyword=${encodeURIComponent(keyword)}` : '?min_price=&max_price=&keyword=&sort_by=';
    await this.goto(`/search${query}`);
  }

  /**
   * Return the number of product cards displayed.
   * @returns {Promise<number>}
   */
  async getProductCount() {
    return this.productCards.count();
  }

  /**
   * Open a product detail page matching a given locator.
   * @param {import('@playwright/test').Locator} linkLocator
   */
  async _openProductLink(linkLocator) {
    await Promise.all([
      this.page.waitForURL(/\/product\//, { waitUntil: 'domcontentloaded' }),
      linkLocator.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Open a product detail page by its card index (0-based).
   * @param {number} [index=0]
   */
  async openProductByIndex(index = 0) {
    await this._openProductLink(this.productTitleLinks.nth(index));
  }

  /**
   * Open a product detail page matching the visible product title.
   * @param {string} productName
   */
  async openProductByName(productName) {
    await this._openProductLink(this.productTitleLinks.filter({ hasText: productName }).first());
  }
}

module.exports = { ShopPage };
