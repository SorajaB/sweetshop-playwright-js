
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { SweetsPage } = require('../pages/sweets.page');
const { BasketPage } = require('../pages/basket.page');

test.describe('Basket', () => {
  test('TC07: Removing the only item leaves the basket empty', async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);
    const basket = new BasketPage(page);

    await home.goto();
    await home.clickNavSweets();
    await expect(page).toHaveURL(/\/sweets/);

    await sweets.waitUntilLoaded();       // ← novo
    await sweets.addFirstItemToBasket();

    await home.clickNavBasket();
    await basket.removeFirstItemIfPresent();

    await expect(page.getByText(/your basket is empty/i)).toBeVisible();
    expect(await basket.lineItemsCount()).toBe(0);
  });
});
