import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

test.describe('Dokan Oman - Login First, Search and Buy Visitor Chair (ZY 2039)', () => {
  test('should login first, then search Visitor Chair (ZY 2039) from home page and fill checkout', async ({
    homePage,
    loginPage,
    shopPage,
    productPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    const email = process.env.DOKAN_EMAIL || dokanData?.credentials?.email || 'm@gmail.com';
    const password = process.env.DOKAN_PASSWORD || dokanData?.credentials?.password || '12345678';
    const productName = 'Visitor Chair (ZY 2039)';

    // Step 1: Go to https://dokan.om/ and log in first
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/users\/login/, { timeout: 15000 });

    // Step 2: Go to home page and search for the product
    await homePage.open();
    await homePage.searchProduct(productName);
    await expect(page).toHaveURL(/\/search/);

    // Step 3: Open "Visitor Chair (ZY 2039)" from search results
    await shopPage.openProductByName(productName);
    await expect(page).toHaveURL(/\/product\/visitor-chair-zy-2039/);
    await expect(productPage.productTitle).toContainText(productName);

    // Step 4: Buy Now -> Modal -> Cart -> Checkout
    await productPage.buyNow();
    await productPage.proceedToCartFromModal();
    await expect(page).toHaveURL(/\/cart/);

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(checkoutPage.orderSummaryHeading).toBeVisible();
    await expect(checkoutPage.paymentOptionHeading).toBeVisible();

    // Step 5: Fill shipping info, choose Cash on Delivery (if shown), and agree to terms
    await checkoutPage.fillShippingInfo({
      name: 'Mehedi Hasan',
      email,
      address: 'Al Buraimi',
      country: 'Oman',
      state: 'Al Buraimi',
      city: 'Al Buraimi',
      postalCode: '512',
      phone: '91234567',
    });

    const hasCodOption = await checkoutPage.selectPaymentOption('cash_on_delivery');
    await checkoutPage.agreeToTerms();

    await expect(checkoutPage.agreeCheckbox).toBeChecked();
    if (hasCodOption) {
      await expect(checkoutPage.submitOrderButton).toBeEnabled();
    }

    if (process.env.DOKAN_COMPLETE_ORDER === 'true') {
      await checkoutPage.completeOrder();
    }
  });
});
