const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Asia Shopping Cart Page (/cart).
 */
class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.emptyCartHeading = page.getByRole('heading', { name: 'Your Cart is empty' }).first();
    this.orderSummaryHeading = page.getByRole('heading', { name: 'Order Summary' });
    this.proceedToCheckoutButton = page.locator('a[href*="/checkout"]:visible').first();
  }

  /**
   * Open the shopping cart page.
   */
  async open() {
    await this.goto('/cart');
  }

  /**
   * Click "Proceed to Checkout" on the cart page to navigate to /checkout.
   */
  async proceedToCheckout() {
    await Promise.all([
      this.page.waitForURL(/\/checkout/, { waitUntil: 'domcontentloaded' }),
      this.proceedToCheckoutButton.click({ noWaitAfter: true }),
    ]);
  }
}

module.exports = { CartPage };
