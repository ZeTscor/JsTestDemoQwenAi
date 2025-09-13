// @ts-check
const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.signupLoginButton = page.locator('a[href="/login"]');
    this.testCasesButton = page.getByRole('link', { name: 'Test Cases', exact: true });
    this.contactUsButton = page.locator('a[href="/contact_us"]');
    this.productsButton = page.locator('a[href="/products"]');
    this.footerWidget = page.locator('.footer-widget');
    this.subscriptionHeading = page.locator('div.footer-widget h2:has-text("Subscription")');
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscriptionButton = page.locator('#subscribe');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async clickSignupLogin() {
    await this.signupLoginButton.click();
  }

  async clickTestCases() {
    await this.testCasesButton.click();
  }

  async clickContactUs() {
    await this.contactUsButton.click();
  }

  async clickProducts() {
    await this.productsButton.click();
  }

  async scrollToFooter() {
    await this.footerWidget.scrollIntoViewIfNeeded();
  }

  async verifySubscriptionSection() {
    await expect(this.subscriptionHeading).toBeVisible();
  }

  async subscribeWithEmail(email) {
    await this.subscriptionEmailInput.fill(email);
    await this.subscriptionButton.click();
  }
}

module.exports = { HomePage };