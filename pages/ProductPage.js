const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Asia Product Detail Page (/product/<slug>).
 */
class ProductPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.productTitle = page.locator('h2.mb-4.fs-16.fw-700.text-dark');
    this.quantityInput = page.locator('#option-choice-form input[name="quantity"]');
    this.increaseQuantityButton = page.locator('#option-choice-form button[data-type="plus"]');
    this.addToCartButton = page.locator('button.add-to-cart[onclick="addToCart()"]').first();
    this.buyNowButton = page.locator('button.buy-now');
    this.addToCartModal = page.locator('#addToCart');
    this.modalProceedToCheckoutLink = page.locator('#addToCart a[href*="/cart"]');
    this.modalBackToShoppingButton = page.locator('#addToCart button:has-text("Back to shopping")');
  }

  /**
   * Open a product page by its slug (e.g. "bd-corridor-jute-tote").
   * @param {string} slug
   */
  async open(slug) {
    await this.goto(`/product/${slug}`);
  }

  /**
   * Set the product quantity by clicking the "+" button until targetQty is reached.
   * @param {number} [targetQty=2]
   */
  async setQuantity(targetQty = 2) {
    const current = Math.round(parseFloat(await this.quantityInput.inputValue()) || 1);
    for (let i = current; i < targetQty; i++) {
      await this.increaseQuantityButton.click();
    }
  }

  /**
   * Click the "Add to cart" button on the product detail page.
   */
  async addToCart() {
    await this.addToCartButton.click();
  }

  /**
   * Click the "Buy Now" button on the product detail page.
   */
  async buyNow() {
    await this.buyNowButton.click();
  }

  /**
   * Wait for the cart confirmation modal and click "Proceed to Checkout" to open /cart.
   */
  async proceedToCartFromModal() {
    await this.modalProceedToCheckoutLink.waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForURL(/\/cart/, { waitUntil: 'domcontentloaded' }),
      this.modalProceedToCheckoutLink.click({ noWaitAfter: true }),
    ]);
  }
}

module.exports = { ProductPage };
