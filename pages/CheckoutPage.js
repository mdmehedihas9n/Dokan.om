const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Asia Checkout Page (/checkout).
 */
class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.form = page.locator('#checkout-form');
    this.savedAddressCards = this.form.locator('label:has(input[name="address_id"])');
    this.nameInput = this.form.locator('input[name="name"]');
    this.emailInput = this.form.locator('input[name="email"]');
    this.addressInput = this.form.locator('textarea[name="address"]');
    this.postalCodeInput = this.form.locator('input[name="postal_code"]');
    this.phoneInput = this.form.locator('input#phone-code');

    this.checkoutLoginLink = this.form.locator('a[data-target="#login_modal"]');
    this.loginModal = page.locator('#login_modal');
    this.modalEmailInput = this.loginModal.locator('input[name="email"]');
    this.modalPasswordInput = this.loginModal.locator('input[name="password"]');
    this.modalLoginButton = this.loginModal.locator('button[type="submit"]');

    this.agreeCheckbox = page.locator('#agree_checkbox');
    this.agreeCheckboxLabel = page.locator('label.aiz-checkbox:has(#agree_checkbox)');
    this.submitOrderButton = page.locator('#submitOrderBtn');

    this.orderSummaryHeading = page.getByRole('heading', { name: 'Order Summary' });
    this.orderTotalCell = page.locator('tr:has-text("Total") td').last();
    this.paymentOptionHeading = page.getByRole('heading', { name: /Select a payment option|Payment method/i });
    this.paymentLoginLink = this.form.locator('a[href*="/users/login"]:visible').first();
    this.additionalInfoHeading = page.getByRole('heading', { name: 'Any additional info?' });
  }

  /**
   * Open the checkout page directly.
   */
  async open() {
    await this.goto('/checkout');
  }

  /**
   * Select an option inside a Bootstrap selectpicker wrapped around a named <select>.
   * @param {string} selectName
   * @param {string} optionText
   */
  async _selectPickerOption(selectName, optionText) {
    const select = this.form.locator(`select[name="${selectName}"]`);
    await select.locator('option', { hasText: optionText }).first().waitFor({ state: 'attached' });
    const wrapper = select.locator('..');
    await wrapper.locator('button.dropdown-toggle').click();
    const item = wrapper.locator('.dropdown-menu.show a.dropdown-item', { hasText: optionText }).first();
    await item.waitFor({ state: 'visible' });
    await item.click();
  }

  /**
   * Select a saved address card on logged-in checkout matching the given text (e.g. "Bangladesh" or "Dhaka").
   * @param {string} [matchText='Bangladesh']
   */
  async selectSavedAddress(matchText = 'Bangladesh') {
    const matchingCard = this.savedAddressCards.filter({ hasText: matchText }).first();
    const targetCard = (await matchingCard.count()) > 0 ? matchingCard : this.savedAddressCards.first();
    const radio = targetCard.locator('input[name="address_id"]');
    if (!(await radio.isChecked())) {
      await targetCard.click();
    }
  }

  /**
   * Fill shipping info fields on guest checkout, or select a matching saved address on logged-in checkout.
   * @param {{
   *   name: string,
   *   email: string,
   *   address: string,
   *   country: string,
   *   state: string,
   *   city: string,
   *   postalCode: string,
   *   phone: string,
   * }} shipping
   */
  async fillShippingInfo({ name, email, address, country, state, city, postalCode, phone }) {
    if ((await this.nameInput.count()) === 0 && (await this.savedAddressCards.count()) > 0) {
      await this.selectSavedAddress(city || state || country);
      return;
    }

    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.addressInput.fill(address);
    await this._selectPickerOption('country_id', country);
    await this._selectPickerOption('state_id', state);
    await this._selectPickerOption('city_id', city);
    await this.postalCodeInput.fill(postalCode);
    await this.phoneInput.fill(phone);
  }

  /**
   * Select a delivery type radio ("carrier" or "pickup_point") if available.
   * @param {'carrier'|'pickup_point'} [type='carrier']
   */
  async selectDeliveryType(type = 'carrier') {
    const radio = this.form.locator(`input[name^="shipping_type_"][value="${type}"]`).first();
    if ((await radio.count()) > 0 && !(await radio.isChecked()) && (await radio.isEnabled())) {
      await radio.locator('..').click();
    }
  }

  /**
   * Select a carrier delivery speed option by value (e.g. "1" = Standard, "2" = Express, "3" = Economy).
   * @param {string} [carrierId='1']
   */
  async selectCarrierOption(carrierId = '1') {
    const radio = this.form.locator(`input[name^="carrier_id_"][value="${carrierId}"]`).first();
    if ((await radio.count()) > 0 && !(await radio.isChecked())) {
      await radio.locator('..').click();
    }
  }

  /**
   * Return the Order Summary total amount text (e.g. "OMR 21.000").
   * @returns {Promise<string>}
   */
  async getOrderTotalText() {
    return (await this.orderTotalCell.innerText()).trim();
  }

  /**
   * Select a payment option radio if available on checkout (e.g. "cash_on_delivery" or "stripe").
   * @param {string} [paymentValue='cash_on_delivery']
   * @returns {Promise<boolean>} Whether the requested payment option radio was present.
   */
  async selectPaymentOption(paymentValue = 'cash_on_delivery') {
    const radio = this.form.locator(`input[name="payment_option"][value="${paymentValue}"]`);
    if ((await radio.count()) === 0) {
      return false;
    }
    if (!(await radio.isChecked())) {
      await radio.locator('..').click();
    }
    return true;
  }

  /**
   * Tick the "I agree to the terms and conditions" checkbox.
   */
  async agreeToTerms() {
    await this.agreeCheckboxLabel.scrollIntoViewIfNeeded();
    if (!(await this.agreeCheckbox.isChecked())) {
      await this.agreeCheckboxLabel.click();
    }
  }

  /**
   * Open the checkout login modal from the shipping info prompt.
   */
  async openLoginModal() {
    await this.checkoutLoginLink.click();
    await this.loginModal.waitFor({ state: 'visible' });
  }

  /**
   * Log in using the checkout login modal (#login_modal).
   * @param {string} email
   * @param {string} password
   */
  async loginInCheckoutModal(email, password) {
    if (!(await this.loginModal.isVisible())) {
      await this.openLoginModal();
    }
    await this.modalEmailInput.fill(email);
    await this.modalPasswordInput.fill(password);
    await Promise.all([
      this.page.waitForLoadState('domcontentloaded'),
      this.modalLoginButton.click({ noWaitAfter: true }),
    ]);
  }

  /**
   * Click the "Complete Order" button to submit the checkout form and wait for navigation.
   */
  async completeOrder() {
    await this.submitOrderButton.scrollIntoViewIfNeeded();
    await Promise.all([
      this.page.waitForURL((url) => !url.pathname.endsWith('/checkout'), {
        waitUntil: 'domcontentloaded',
      }),
      this.submitOrderButton.click({ noWaitAfter: true }),
    ]);
  }
}

module.exports = { CheckoutPage };
