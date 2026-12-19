const { BasePage } = require('./BasePage');

/**
 * Page Object for the Dokan Oman Home Page (https://dokan.om/).
 */
class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.searchInput = page.locator('#search');
    this.loginLink = page.locator('a[href*="/users/login"]:visible').first();
    this.registrationLink = page.locator('a[href*="/users/registration"]:visible').first();
    this.sellerLoginLink = page.locator('a[href*="/seller/login"]:visible').first();
    this.becomeSellerLink = page.locator('a[href*="/shops/create"]:visible').first();
    this.cartSummary = page.locator('header a[title="Cart"]:visible').first();

    // Primary navigation links
    this.navHomeLink = page.locator('a.header_menu_links:has-text("Home"):visible').first();
    this.navShopLink = page.locator('a.header_menu_links:has-text("Shop"):visible').first();
    this.navFlashSaleLink = page.locator('a.header_menu_links:has-text("Flash Sale"):visible').first();
    this.navAllBrandsLink = page.locator('a.header_menu_links:has-text("All Brands"):visible').first();
    this.navAllCategoriesLink = page.locator('a.header_menu_links:has-text("All categories"):visible').first();
    this.bangladeshCorridorLink = page.locator('a[href*="/shop/seller-test-shop-239"]:visible').first();
  }

  /**
   * Open the Dokan Asia homepage.
   */
  async open() {
    await this.goto('/');
  }

  /**
   * Search for a product keyword from the header search bar.
   * @param {string} keyword
   */
  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await Promise.all([
      this.page.waitForURL(/\/search/, { waitUntil: 'domcontentloaded' }),
      this.searchInput.press('Enter', { noWaitAfter: true }),
    ]);
  }

  /**
   * Navigate to the Customer Login page via header link.
   */
  async goToLogin() {
    await Promise.all([
      this.page.waitForURL(/\/users\/login/, { waitUntil: 'domcontentloaded' }),
      this.loginLink.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Navigate to the Customer Registration page via Login page ("Create Account").
   */
  async goToRegistration() {
    await this.goToLogin();
    const regLink = this.page.locator('a[href*="/users/registration"]:visible').first();
    await Promise.all([
      this.page.waitForURL(/\/users\/registration/, { waitUntil: 'domcontentloaded' }),
      regLink.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Navigate to the Shop listing page.
   */
  async goToShop() {
    await Promise.all([
      this.page.waitForURL(/\/search/, { waitUntil: 'domcontentloaded' }),
      this.navShopLink.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Navigate to the Bangladesh Corridor Store section.
   */
  async goToBangladeshCorridor() {
    await Promise.all([
      this.page.waitForURL(/\/shop\/seller-test-shop-239/, { waitUntil: 'domcontentloaded' }),
      this.bangladeshCorridorLink.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Return the visible cart summary text (e.g., "৳0.00 (0 Items)").
   * @returns {Promise<string>}
   */
  async getCartSummaryText() {
    return (await this.cartSummary.innerText()).trim();
  }
}

module.exports = { HomePage };
