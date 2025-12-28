

class SweetsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }


  async waitUntilLoaded() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.getByRole('heading', { name: /browse sweets/i }).waitFor();
    await this.page.locator('.card').first().waitFor({ timeout: 10000 });
  }


  async headingText() {
    return this.page.getByRole('heading').first().innerText();
  }



async addFirstItemToBasket() {
  const firstCard = this.page.locator('.card').first();
  await firstCard.scrollIntoViewIfNeeded();
  await firstCard.waitFor({ timeout: 10000 });


  const btn = firstCard.getByRole('button', { name: /(add to basket|add to cart)/i });
  if (await btn.count()) {
    await btn.first().scrollIntoViewIfNeeded();
    await expect(btn.first()).toBeEnabled();
    await btn.first().click();


    const addedBadge = firstCard.getByText(/added|in basket|in cart/i);
    if (await addedBadge.count()) {
      await addedBadge.first().waitFor({ timeout: 3000 }).catch(() => {});
    }
    return;
  }


  const lnk = firstCard.getByRole('link', { name: /(add to basket|add to cart)/i });
  if (await lnk.count()) {
    await lnk.first().scrollIntoViewIfNeeded();
    await lnk.first().click();
    return;
  }


  const anyCta = firstCard.getByText(/add to basket|add to cart/i, { exact: false });
  await anyCta.first().scrollIntoViewIfNeeded();
  await anyCta.first().click();
}


  /**
   * Broj kartica u sekciji (opciono, za provjere).
   */
  async popularCardsCount() {
    const cards = this.page.locator("section:has-text('Most popular') >> .card, .card");
    return cards.count();
  }
}

module.exports = { SweetsPage };

