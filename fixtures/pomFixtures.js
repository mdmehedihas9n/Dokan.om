const { test: base, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { RegistrationPage } = require('../pages/RegistrationPage');
const { ShopPage } = require('../pages/ShopPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { CookHabibiPage } = require('../pages/CookHabibiPage');
const { CookHabibiDishPage } = require('../pages/CookHabibiDishPage');
const { CookHabibiOrdersPage } = require('../pages/CookHabibiOrdersPage');

/**
 * Extended Playwright test fixture providing a single shared browser window
 * (per worker) and initialized Dokan Asia Page Objects.
 */
const test = base.extend({
  sharedPage: [
    async ({ browser }, use, workerInfo) => {
      const context = await browser.newContext({
        baseURL: workerInfo.project.use.baseURL,
        viewport: workerInfo.project.use.viewport ?? null,
      });
      const page = await context.newPage();
      page.setDefaultTimeout(workerInfo.project.use.actionTimeout || 60000);
      page.setDefaultNavigationTimeout(workerInfo.project.use.navigationTimeout || 60000);
      await use(page);
      // Keep the browser window open for 5 seconds after the script finishes.
      if (!page.isClosed()) {
        await page.waitForTimeout(5000);
      }
      await context.close();
    },
    { scope: 'worker' },
  ],
  page: async ({ sharedPage }, use) => {
    await use(sharedPage);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  shopPage: async ({ page }, use) => {
    await use(new ShopPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  cookHabibiPage: async ({ page }, use) => {
    await use(new CookHabibiPage(page));
  },
  cookHabibiDishPage: async ({ page }, use) => {
    await use(new CookHabibiDishPage(page));
  },
  cookHabibiOrdersPage: async ({ page }, use) => {
    await use(new CookHabibiOrdersPage(page));
  },
});

module.exports = { test, expect };
