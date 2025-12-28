

class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) { this.page = page; }

  async goto() { await this.page.goto('/'); }


  async clickNavSweets() {
    await this.page
      .getByRole('navigation')
      .getByRole('link', { name: 'Sweets', exact: true })
      .click();
  }


  async clickNavAbout() {
    await this.page
      .getByRole('navigation')
      .getByRole('link', { name: 'About', exact: true })
      .click();
  }


  async clickNavLogin() {
    await this.page
      .getByRole('navigation')
      .getByRole('link', { name: 'Login', exact: true })
      .click();
  }


  async clickNavBasket() {
    await this.page
      .getByRole('navigation')
      .getByRole('link', { name: /basket/i })
      .click();
  }


  async clickBrowseSweetsCta() {
    await this.page.getByRole('link', { name: 'Browse Sweets', exact: true }).click();
  }
}

module.exports = { HomePage };

