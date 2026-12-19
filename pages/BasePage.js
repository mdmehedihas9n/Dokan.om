/**
 * Base Page Object providing shared navigation and page utility methods
 * for all Dokan Asia page objects.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a relative path (resolved against Playwright baseURL) or full URL.
   * @param {string} [path='/']
   */
  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Return the current page title.
   * @returns {Promise<string>}
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Return the current page URL.
   * @returns {string}
   */
  getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
