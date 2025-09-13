// @ts-check
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.newUserSignupHeading = page.locator('div.signup-form h2:has-text("New User Signup!")');
    this.loginToYourAccountHeading = page.locator('div.login-form h2:has-text("Login to your account")');
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.incorrectLoginMessage = page.locator('p:has-text("Your email or password is incorrect!")');
    this.emailAlreadyExistMessage = page.locator('p:has-text("Email Address already exist!")');
  }

  async verifyNewUserSignupVisible() {
    await expect(this.newUserSignupHeading).toBeVisible();
  }

  async verifyLoginToYourAccountVisible() {
    await expect(this.loginToYourAccountHeading).toBeVisible();
  }

  async signupUser(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async loginUser(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyIncorrectLoginMessage() {
    await expect(this.incorrectLoginMessage).toBeVisible();
  }

  async verifyEmailAlreadyExistMessage() {
    await expect(this.emailAlreadyExistMessage).toBeVisible();
  }
}

module.exports = { LoginPage };