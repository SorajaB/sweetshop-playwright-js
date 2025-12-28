

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { SweetsPage } = require('../pages/sweets.page');
const { BasketPage } = require('../pages/basket.page');

test.describe('Basket Add', () => {
  test('TC05: Add first item on /sweets then verify it appears in Basket', async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);
    const basket = new BasketPage(page);

    await home.goto();
    await home.clickNavSweets();
    await expect(page).toHaveURL(/\/sweets/);

    await sweets.waitUntilLoaded();
    await sweets.addFirstItemToBasket();


    await page.waitForLoadState('networkidle');


    await home.clickNavBasket();
    await expect(page).toHaveURL(/\/basket/);


    await basket.waitUntilLoaded();


    const emptyCount = await page.getByText(/your basket is empty/i).count();
    const count = await basket.lineItems();

    expect(emptyCount).toBe(0);
    expect(count).toBeGreaterThanOrEqual(1);
  });
});


