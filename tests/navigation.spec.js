const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { SweetsPage } = require('../pages/sweets.page');

test.describe('Navigation', () => {
  test('TC01: Navbar Sweets link navigates to /sweets', async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);

    await home.goto();
    await home.clickNavSweets();

    await expect(page).toHaveURL(/\/sweets/);
    const heading = await sweets.headingText();
    expect(heading.toLowerCase()).toContain('browse');
  });

  test('TC03: Home “Browse sweets” CTA navigates to /sweets', async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);

    await home.goto();
    await home.clickBrowseSweetsCta();

    await expect(page).toHaveURL(/\/sweets/);
    const heading = await sweets.headingText();
    expect(heading.toLowerCase()).toContain('browse');
  });
});
