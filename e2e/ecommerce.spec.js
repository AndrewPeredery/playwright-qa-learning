import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { testData } from '../utils/test-data.js';

test.describe('E-commerce Smoke Tests', () => {

  for (const product of testData.products) {

    test(`customer can purchase ${product.name}`, async ({ page }) => {

      const loginPage = new LoginPage(page);
      const productsPage = new ProductsPage(page);
      const checkoutPage = new CheckoutPage(page);

      // 1. Login
      await loginPage.open();
      await loginPage.login(testData.username, testData.password);

      // 2. Select product
      await productsPage.selectProduct(product);

      // 3. Add product to cart
      await productsPage.addToCart();

      // 4. Open cart
      await productsPage.openCart();
      await expect(page.locator('.cart_item')).toHaveCount(1);

      // 5. Checkout
      await checkoutPage.startCheckout();
      await checkoutPage.enterCustomerInformation(testData.customer);
      await checkoutPage.verifyOrderSummary(product);
      await checkoutPage.verifyOrderTotals(product, testData.taxRate);

      // 6. Complete purchase
      await checkoutPage.finishCheckout();
    });


    // NEW TEST: Remove product from cart
    test(`customer can remove ${product.name} from cart`, async ({ page }) => {

      const loginPage = new LoginPage(page);
      const productsPage = new ProductsPage(page);

      // 1. Login
      await loginPage.open();
      await loginPage.login(testData.username, testData.password);

      // 2. Select product
      await productsPage.selectProduct(product);

      // 3. Add product to cart
      await productsPage.addToCart();

      // 4. Remove product and verify cart is empty
      await productsPage.removeFromCart();
    });

  }

});
