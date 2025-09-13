// @ts-check
const { expect } = require('@playwright/test');

class TestCasesPage {
  constructor(page) {
    this.page = page;
    this.testCasesHeading = page.locator('h2:has-text("Test Cases")');
  }

  async verifyTestCasesPage() {
    await expect(this.testCasesHeading).toBeVisible();
  }
}

module.exports = { TestCasesPage };