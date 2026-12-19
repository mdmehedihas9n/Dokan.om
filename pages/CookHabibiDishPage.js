const { BasePage } = require('./BasePage');

/**
 * Page Object for a Cook Habibi Dish Detail Page (/cook-habibi/dish/<id>).
 */
class CookHabibiDishPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.dishTitle = page.locator('h1');
    this.orderForm = page.locator('[data-order-form]');
    this.slotRadios = this.orderForm.locator('input[name="slot"]');
    this.increaseQtyButton = page.locator('button[data-qty-step="1"]');
    this.decreaseQtyButton = page.locator('button[data-qty-step="-1"]');
    this.favouriteButton = page.locator('button[data-fav]');
    this.orderButton = page.locator('[data-order-btn]');
    this.addressSheet = page.locator('#ch-address-sheet');
    this.addressSheetCloseButton = this.addressSheet.locator('button[data-close-sheet]').first();
    this.addAddressLink = page.locator('a.ch-btn[href*="add_address"]');
  }

  /**
   * Open a specific Cook Habibi dish page by numeric ID.
   * @param {number|string} dishId
   */
  async open(dishId) {
    await this.goto(`/cook-habibi/dish/${dishId}`);
  }

  /**
   * Select order type ("instant" or "preorder").
   * @param {'instant'|'preorder'} [type='instant']
   */
  async selectOrderType(type = 'instant') {
    const radio = this.orderForm.locator(`input[name="type"][value="${type}"]`);
    if (await radio.count()) {
      await radio.locator('..').click();
    }
  }

  /**
   * Select fulfilment method ("delivery" or "pickup").
   * @param {'delivery'|'pickup'} [fulfil='delivery']
   */
  async selectFulfilment(fulfil = 'delivery') {
    const radio = this.orderForm.locator(`input[name="fulfil"][value="${fulfil}"]`);
    if (await radio.count()) {
      await radio.locator('..').click();
    }
  }

  /**
   * Ensure a delivery/pickup time slot radio is selected.
   * @param {number} [index=0]
   */
  async selectSlot(index = 0) {
    const slot = this.slotRadios.nth(index);
    if (await slot.count()) {
      if (!(await slot.isChecked())) {
        await slot.locator('..').click();
      }
    }
  }

  /**
   * Increase the dish quantity by clicking the "+" step button.
   * @param {number} [steps=1]
   */
  async increaseQuantity(steps = 1) {
    for (let i = 0; i < steps; i++) {
      await this.increaseQtyButton.click();
    }
  }

  /**
   * Configure dish order options (type, fulfilment, slot, quantity).
   * @param {{ type?: 'instant'|'preorder', fulfil?: 'delivery'|'pickup', slotIndex?: number, qtySteps?: number }} [options]
   */
  async configureOrder({ type = 'instant', fulfil = 'delivery', slotIndex = 0, qtySteps = 0 } = {}) {
    await this.selectOrderType(type);
    await this.selectFulfilment(fulfil);
    await this.selectSlot(slotIndex);
    if (qtySteps > 0) {
      await this.increaseQuantity(qtySteps);
    }
  }

  /**
   * Click the "Order • OMR ..." button.
   * Redirects guest users to /users/login, or submits/opens sheet for logged-in users.
   */
  async clickOrder() {
    await this.orderButton.click({ noWaitAfter: true });
  }

  /**
   * Complete an authenticated Cook Habibi order and wait for navigation to /cook-habibi/orders.
   * If delivery is selected without a saved address, falls back to pickup when allowPickupFallback is true.
   * @param {{ type?: 'instant'|'preorder', fulfil?: 'delivery'|'pickup', qtySteps?: number, allowPickupFallback?: boolean }} [options]
   */
  async placeOrderAndComplete({
    type = 'instant',
    fulfil = 'delivery',
    qtySteps = 0,
    allowPickupFallback = true,
  } = {}) {
    await this.configureOrder({ type, fulfil, qtySteps });
    await this.clickOrder();

    // If user has no saved delivery address, #ch-address-sheet opens; optionally switch to pickup.
    const sheetVisible = await this.addressSheet
      .waitFor({ state: 'visible', timeout: 2000 })
      .then(() => true)
      .catch(() => false);

    if (sheetVisible && allowPickupFallback && fulfil === 'delivery') {
      await this.addressSheetCloseButton.click();
      await this.selectFulfilment('pickup');
      await this.clickOrder();
    }

    await this.page.waitForURL(/\/cook-habibi\/orders/, { waitUntil: 'domcontentloaded' });
  }
}

module.exports = { CookHabibiDishPage };
