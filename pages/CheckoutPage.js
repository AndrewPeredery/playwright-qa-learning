
import { expect } from '@playwright/test';

export class CheckoutPage {

  constructor(page) {
    this.page = page;

    // Order summary locators
    this.summaryProductName = page.locator('.inventory_item_name');

    this.summaryProductPrice = page.locator('.inventory_item_price');

    this.summaryQuantity = page.locator('.cart_quantity');

    this.subtotal = page.locator('.summary_subtotal_label');

    this.tax = page.locator('.summary_tax_label');

    this.total = page.locator('.summary_total_label');

    // Locators
    this.checkoutButton = page.locator('[data-test="checkout"]');

    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');

    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');

    this.confirmationMessage = page.locator('.complete-header');
  }

  // Start checkout
  async startCheckout() {
    await this.checkoutButton.click();
  }

  // Enter customer information
  async enterCustomerInformation(customer) {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);

    await this.continueButton.click();
  }

  // Verify order summary
  async verifyOrderSummary(product) {

    await expect(this.summaryProductName)
      .toHaveText(product.name);

    await expect(this.summaryProductPrice)
      .toHaveText(`$${product.price.toFixed(2)}`);

    await expect(this.summaryQuantity)
      .toHaveText('1');
  }


  // Verify order totals
  async verifyOrderTotals(product, taxRate) {

    const expectedSubtotal = product.price;

    const expectedTax = Math.round(
      expectedSubtotal * taxRate * 100
    ) / 100;

    const expectedTotal = Math.round(
      (expectedSubtotal + expectedTax) * 100
    ) / 100;

    await expect(this.subtotal)
      .toHaveText(`Item total: $${expectedSubtotal.toFixed(2)}`);

    await expect(this.tax)
      .toHaveText(`Tax: $${expectedTax.toFixed(2)}`);

    await expect(this.total)
      .toHaveText(`Total: $${expectedTotal.toFixed(2)}`);
  }

  // Complete purchase
  async finishCheckout() {
    await this.finishButton.click();

    await expect(this.confirmationMessage)
      .toHaveText('Thank you for your order!');

  }
}
