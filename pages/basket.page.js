class BasketPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) { this.page = page; }

  async isEmptyMessageVisible() {
    return this.page.getByText(/your basket is empty/i).isVisible();
  }




async lineItems() {

  const std = this.page.locator('.basket-item');
  const stdCount = await std.count();
  if (stdCount > 0) return stdCount;


  const liQty = this.page.locator('li:has-text("Qty"), .list-group-item:has-text("Qty")');
  const liCount = await liQty.count();
  if (liCount > 0) return liCount;


  const rowCount = await this.page.locator('table tbody tr').count();
  if (rowCount > 0) return rowCount;


  const removeBtns = await this.page.getByRole('button', { name: /remove/i }).count();
  if (removeBtns > 0) return removeBtns;

  return 0;
}

async waitUntilLoaded() {
  await this.page.waitForLoadState('domcontentloaded');

  const empty = this.page.getByText(/your basket is empty/i);
  const anyItem = this.page.locator('.basket-item, li:has-text("Qty"), table tbody tr');
  await Promise.race([
    empty.waitFor({ timeout: 5000 }).catch(() => {}),
    anyItem.first().waitFor({ timeout: 5000 }).catch(() => {})
  ]);
}


  async removeFirstItemIfPresent() {
    const btn = this.page.getByRole('button', { name: /remove/i }).first();
    if (await btn.count()) {
      await btn.click();
    } else {
      await this.page.getByText(/remove/i).first().click();
    }
  }
}
module.exports = { BasketPage };
