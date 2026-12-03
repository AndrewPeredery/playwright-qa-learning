import { test, expect } from '@playwright/test';

const users = [
  {
    username: 'standard_user',
    password: 'secret_sauce',
    expectedResult: 'success'
  },
  {
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedResult: 'failure'
  },
    {
    username: 'invalid_user',
    password: 'wrong_password',
    expectedResult: 'failure'
  }
];

test.describe('Login Functionality', () => {

users.forEach(testUser => {

    test(`Login test for ${testUser.username} @${testUser.expectedResult === 'success' ? 'smoke' : 'regression'}`, async ({ page }) => {

        // Open login page
        await page.goto('https://www.saucedemo.com/');

        // Fill in username and password
        await page.locator('[data-test="username"]').fill(testUser.username);
        await page.locator('[data-test="password"]').fill(testUser.password);

        // Click login button
        await page.locator('[data-test="login-button"]').click();

        // Verify login result
        if (testUser.expectedResult === 'success') {
            await expect(page.getByText('Products', { exact: true })).toBeVisible();
        } else {
            await expect(page.locator('[data-test="error"]')).toBeVisible();
        }
        });
    });
});