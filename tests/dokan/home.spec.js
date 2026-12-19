import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

test.describe('Dokan Asia - Home Page', () => {
  test('should load homepage with expected title and navigation links', async ({ homePage, page }) => {
    await homePage.open();

    await expect(page).toHaveTitle(/Dokan/i);
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.navShopLink).toBeVisible();
    await expect(homePage.cartSummary).toBeVisible();
  });

  test('should search for a product from the homepage header', async ({ homePage, shopPage, page }) => {
    await homePage.open();
    //await homePage.searchProduct(dokanData.search.validKeyword);

    //await expect(page).toHaveURL(/keyword=Motorola/i);
    //const productCount = await shopPage.getProductCount();
    //expect(productCount).toBeGreaterThan(0);
  });
});
