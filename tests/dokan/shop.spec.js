import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

test.describe('Dokan Asia - Shop, Product, Cart & Checkout', () => {
  test('should display empty cart message when cart has no items', async ({ cartPage, page }) => {
    await cartPage.open();

    await expect(page).toHaveURL(/\/cart/);
    await expect(cartPage.emptyCartHeading).toBeVisible();
  });

  test('should open a product from shop listing and verify product controls', async ({ shopPage, productPage, page }) => {
    await shopPage.open();
    const count = await shopPage.getProductCount();
    expect(count).toBeGreaterThan(0);

    await shopPage.openProductByIndex(0);
    await expect(page).toHaveURL(/\/product\//);
    await expect(productPage.productTitle).toBeVisible();
    await expect(productPage.addToCartButton).toBeVisible();
    await expect(productPage.buyNowButton).toBeVisible();
  });

  test('should navigate to checkout, fill shipping info, agree to terms, and open login flow', async ({
    productPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    await productPage.open('bd-corridor-jute-tote');
    await expect(productPage.productTitle).toContainText('Jute Craft Woven Tote Bag');

    await productPage.buyNow();
    await productPage.proceedToCartFromModal();
    await expect(page).toHaveURL(/\/cart/);

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(checkoutPage.orderSummaryHeading).toBeVisible();
    await expect(checkoutPage.paymentOptionHeading).toBeVisible();

    await checkoutPage.fillShippingInfo({
      name: 'Mehedi Hasan',
      email: 'sqa@gmail.com',
      address: 'Al Buraimi',
      country: 'Oman',
      state: 'Al Buraimi',
      city: 'Al Buraimi',
      postalCode: '512',
      phone: '91234567',
    });

    await checkoutPage.selectPaymentOption('cash_on_delivery');
    await checkoutPage.agreeToTerms();

    await expect(checkoutPage.agreeCheckbox).toBeChecked();
    await expect(checkoutPage.submitOrderButton).toBeEnabled();

    // Open checkout login modal so returning customers can sign in before completing the purchase
    await checkoutPage.openLoginModal();
    await expect(checkoutPage.modalEmailInput).toBeVisible();
    await expect(checkoutPage.modalPasswordInput).toBeVisible();
    await expect(checkoutPage.modalLoginButton).toBeVisible();

    const email = dokanData?.credentials?.email || process.env.DOKAN_EMAIL || '';
    const password = dokanData?.credentials?.password || process.env.DOKAN_PASSWORD || '';
    if (email && password) {
      await checkoutPage.loginInCheckoutModal(email, password);
      await expect(checkoutPage.submitOrderButton).toBeVisible();
    }
  });
});
