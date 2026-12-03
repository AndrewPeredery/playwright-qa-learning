
import { expect } from '@playwright/test';

export class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    //this.continueButton = page.locator('[data-test="continue-button"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  // Open login page
  async open() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Login with credentials
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    await expect(
        this.page.getByText('Products', { exact: true })
    ).toBeVisible();
    }
}