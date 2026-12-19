const { BasePage } = require('./BasePage');

/**
 * Page Object for Cook Habibi home-cooked meals service (/cook-habibi).
 */
class CookHabibiPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heroHeading = page.locator('h1');
    this.dishCards = page.locator('a.mk-dish[href*="/cook-habibi/dish/"]');
    this.kitchenLinks = page.locator('a[href*="/cook-habibi/kitchen/"]');
    this.cooksNavLink = page.locator('a[href*="/cook-habibi/cooks"]:visible').first();
    this.ordersNavLink = page.locator('a[href*="/cook-habibi/orders"]:visible').first();
    this.vouchersNavLink = page.locator('a[href*="/cook-habibi/vouchers"]:visible').first();
    this.basketLink = page.locator('[data-basket-link]:visible').first();
  }

  /**
   * Open the Cook Habibi landing page.
   */
  async open() {
    await this.goto('/cook-habibi');
  }

  /**
   * Return the total number of dish cards rendered on Cook Habibi.
   * @returns {Promise<number>}
   */
  async getDishCount() {
    return this.dishCards.count();
  }

  /**
   * Open a dish detail page by 0-based card index.
   * @param {number} [index=0]
   */
  async openDishByIndex(index = 0) {
    await Promise.all([
      this.page.waitForURL(/\/cook-habibi\/dish\//, { waitUntil: 'domcontentloaded' }),
      this.dishCards.nth(index).click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Open a dish detail page matching its dish name.
   * @param {string} dishName
   */
  async openDishByName(dishName) {
    const dish = this.dishCards.filter({ hasText: dishName }).first();
    await Promise.all([
      this.page.waitForURL(/\/cook-habibi\/dish\//, { waitUntil: 'domcontentloaded' }),
      dish.click({ noWaitAfter: true }),
    ]);
  }
}

module.exports = { CookHabibiPage };
