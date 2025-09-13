// @ts-check
const { expect } = require('@playwright/test');

class ContactUsPage {
  constructor(page) {
    this.page = page;
    this.getInTouchHeading = page.locator('div.contact-form h2:has-text("Get In Touch")');
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageInput = page.locator('textarea[data-qa="message"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
  }

  async verifyGetInTouchVisible() {
    await expect(this.getInTouchHeading).toBeVisible();
  }

  async fillContactForm(name, email, subject, message) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async acceptAlert() {
    this.page.on('dialog', dialog => dialog.accept());
  }
}

module.exports = { ContactUsPage };