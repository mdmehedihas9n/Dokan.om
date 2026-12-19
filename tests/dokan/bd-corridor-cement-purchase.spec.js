import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

test.describe('Dokan Oman - Login First, Bangladesh Corridor Cement Purchase (Qty 2)', () => {
  test('should login first, go to Bangladesh Corridor, search Cement (qty 2), fill BD checkout and complete order', async ({
    homePage,
    loginPage,
    shopPage,
    productPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    const email = process.env.DOKAN_EMAIL || dokanData?.credentials?.email || 'customer@gmail.com';
    const password = process.env.DOKAN_PASSWORD || dokanData?.credentials?.password || '12345678';

    // Step 1: Log in first at the start of the script
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/users\/login/, { timeout: 15000 });

    // Step 2: Go to Bangladesh Corridor section
    await homePage.open();
    await homePage.goToBangladeshCorridor();
    await expect(page).toHaveURL(/\/shop\/seller-test-shop-239/);

    // Step 3: Search for Cement and enter /product/bd-construction-cement
    await homePage.searchProduct('Cement');
    await expect(page).toHaveURL(/\/search/);
    await shopPage.openProductByName('Cement');
    await expect(page).toHaveURL(/\/product\/bd-construction-cement/);
    await expect(productPage.productTitle).toContainText('Cement');

    // Step 4: Set quantity to 2 and click Buy Now
    await productPage.setQuantity(2);
    await expect(productPage.quantityInput).toHaveValue('2');
    await productPage.buyNow();

    // Step 5: Proceed to Checkout from modal -> Cart details page -> Checkout page
    await productPage.proceedToCartFromModal();
    await expect(page).toHaveURL(/\/cart/);
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout/);

    // Step 6: Select Bangladesh location in address
    await checkoutPage.fillShippingInfo({
      name: 'Mehedi Hasan',
      email,
      address: 'Gulshan 1, Dhaka',
      country: 'Bangladesh',
      state: 'Dhaka',
      city: 'Dhaka',
      postalCode: '1216',
      phone: '01725385333',
    });

    // Step 7: Select Delivery Type & Carrier option, then check payment amount
    await checkoutPage.selectDeliveryType('carrier');
    await checkoutPage.selectCarrierOption('1');
    const totalAmount = await checkoutPage.getOrderTotalText();
    expect(totalAmount).toMatch(/OMR\s*\d+/i);

    // Step 8: Select payment option (if radio is shown), tick "I agree to the", and Complete Order
    await checkoutPage.selectPaymentOption('cash_on_delivery');
    await checkoutPage.agreeToTerms();
    await expect(checkoutPage.agreeCheckbox).toBeChecked();
    await expect(checkoutPage.submitOrderButton).toBeEnabled();

    await checkoutPage.completeOrder();
    await expect(page).not.toHaveURL(/\/checkout$/);
  });
});
