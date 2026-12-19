import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

function getAuthCredentials() {
  return {
    email: dokanData?.credentials?.email || process.env.DOKAN_EMAIL || '',
    password: dokanData?.credentials?.password || process.env.DOKAN_PASSWORD || '',
  };
}

test.describe('Dokan Oman - Cook Habibi Flow', () => {
  test('should open Cook Habibi page and display dishes and navigation', async ({ cookHabibiPage, page }) => {
    await cookHabibiPage.open();

    await expect(page).toHaveURL(/\/cook-habibi/);
    await expect(page).toHaveTitle(/Cook Habibi/i);
    await expect(cookHabibiPage.heroHeading).toBeVisible();
    await expect(cookHabibiPage.cooksNavLink).toBeVisible();
    await expect(cookHabibiPage.ordersNavLink).toBeVisible();
    await expect(cookHabibiPage.vouchersNavLink).toBeVisible();

    const dishCount = await cookHabibiPage.getDishCount();
    expect(dishCount).toBeGreaterThan(0);
  });

  test('Scenario 1: select product first -> click Order -> login -> complete order', async ({
    cookHabibiPage,
    cookHabibiDishPage,
    loginPage,
    page,
  }) => {
    // Ensure fresh logged-out session so clicking Order first routes through login
    await page.context().clearCookies();

    await cookHabibiPage.open();
    await cookHabibiPage.openDishByIndex(0);

    const selectedDishUrl = page.url();
    await expect(page).toHaveURL(/\/cook-habibi\/dish\//);
    await expect(cookHabibiDishPage.dishTitle).toBeVisible();
    await expect(cookHabibiDishPage.orderButton).toBeVisible();

    await cookHabibiDishPage.configureOrder({ type: 'instant', fulfil: 'delivery', qtySteps: 1 });
    await Promise.all([
      page.waitForURL(/\/users\/login/, { waitUntil: 'domcontentloaded' }),
      cookHabibiDishPage.clickOrder(),
    ]);
    await expect(page).toHaveURL(/\/users\/login/);

    const { email, password } = getAuthCredentials();
    if (!email || !password) {
      return;
    }

    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/users\/login/);

    // Return to selected dish if post-login redirects elsewhere, then complete the order
    if (!page.url().includes('/cook-habibi/dish/')) {
      await page.goto(selectedDishUrl, { waitUntil: 'domcontentloaded' });
    }

    const fulfil = process.env.DOKAN_COOK_FULFIL === 'pickup' ? 'pickup' : 'delivery';
    await cookHabibiDishPage.placeOrderAndComplete({ type: 'instant', fulfil, qtySteps: 1 });
    await expect(page).toHaveURL(/\/cook-habibi\/orders/);
  });

  test('Scenario 2: login first -> select Cook Habibi product -> complete order', async ({
    homePage,
    loginPage,
    cookHabibiPage,
    cookHabibiDishPage,
    page,
  }) => {
    const { email, password } = getAuthCredentials();
    test.skip(
      !email || !password,
      'Set DOKAN_EMAIL and DOKAN_PASSWORD (or fill test-data/dokanData.js credentials) to run login-first complete order.'
    );

    await page.context().clearCookies();

    // Step 1: Open website and log in first
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/users\/login/, { timeout: 15000 });

    // Step 2: Open Cook Habibi and select a dish
    await cookHabibiPage.open();
    await cookHabibiPage.openDishByIndex(0);
    await expect(cookHabibiDishPage.dishTitle).toBeVisible();

    // Step 3: Choose order options and complete the food order
    const fulfil = process.env.DOKAN_COOK_FULFIL === 'pickup' ? 'pickup' : 'delivery';
    await cookHabibiDishPage.placeOrderAndComplete({ type: 'instant', fulfil, qtySteps: 1 });
    await expect(page).toHaveURL(/\/cook-habibi\/orders/);
  });
});
