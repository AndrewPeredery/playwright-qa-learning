
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { testData } from '../utils/test-data.js';

test.describe('Smoke Test Suite', () => {

  test('User can successfully log in @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(testData.username, testData.password);

    // Verify successful login
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('User can add a product to cart @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(testData.username, testData.password);

    // Select product
    await productsPage.selectProduct(testData.products[0]);

    // Add product and verify cart badge
    await productsPage.addToCart();
  });

});
