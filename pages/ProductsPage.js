
import { expect } from '@playwright/test';

export class ProductsPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.removeButton = page.locator('[data-test="remove"]');
  }

  // Select a product
  async selectProduct(product) {
    await this.page
      .locator(`[data-test="${product.titleLinkTestId}"]`)
      .click();

    await expect(
      this.page.getByText(product.name, { exact: true }).first()
    ).toBeVisible();
  }

  // Add product to cart
  async addToCart() {
    await this.addToCartButton.click();

    await expect(this.removeButton).toBeVisible();
    await expect(this.cartBadge).toHaveText('1');
  }

  // Open shopping cart
  async openCart() {
    await this.cartLink.click();
  }


async removeFromCart() {
  // 1. Click Remove
    await this.removeButton.click();

  // 2. Verify cart badge disappears
    await expect(this.cartBadge).toBeHidden();

  // 3. Open shopping cart
    await this.openCart();

  // 4. Verify cart is empty
    await expect(this.page.locator('.cart_item')).toHaveCount(0);

}

}
