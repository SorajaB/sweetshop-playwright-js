class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) { this.page = page; }

  async goto() { await this.page.goto('/login'); }

  async fillEmail(email) {
    if (await this.page.getByLabel('Email').count()) {
      await this.page.getByLabel('Email').fill(email);
    } else if (await this.page.getByPlaceholder('Email').count()) {
      await this.page.getByPlaceholder('Email').fill(email);
    } else {
      await this.page.locator("input[type='email'], input[name='email']").first().fill(email);
    }
  }

  async fillPassword(pwd) {
    if (await this.page.getByLabel('Password').count()) {
      await this.page.getByLabel('Password').fill(pwd);
    } else if (await this.page.getByPlaceholder('Password').count()) {
      await this.page.getByPlaceholder('Password').fill(pwd);
    } else {
      await this.page.locator("input[type='password'], input[name='password']").first().fill(pwd);
    }
  }

  async submit() {
    const loginBtn = this.page.getByRole('button', { name: /login/i });
    if (await loginBtn.count()) {
      await loginBtn.click();
    } else {
      await this.page.getByRole('button').first().click();
    }
  }
}
module.exports = { LoginPage };
