

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { LoginPage } = require('../pages/login.page');

test.describe('Login Negative', () => {
  test('TC08: Invalid credentials keep user unauthenticated', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.goto();
    await home.clickNavLogin();

    await login.fillEmail('nobody@example.com');
    await login.fillPassword('wrongpass123!');
    await login.submit();


    await expect(page.getByRole('button', { name: /login/i })).toBeVisible();


    const emailField =
      (await page.getByLabel(/email/i).count()) ? page.getByLabel(/email/i) :
      (await page.getByPlaceholder(/email/i).count()) ? page.getByPlaceholder(/email/i) :
      null;

    if (emailField) {
      await expect(emailField).toBeVisible();
    }

    // (Opcionalno) negativno: nije otišao na tipične uspješne rute
    // await expect(page).not.toHaveURL(/\/(sweets|basket)/);
  });
});


