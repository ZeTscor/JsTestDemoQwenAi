// @ts-check
const { expect } = require('@playwright/test');

class SignupPage {
  constructor(page) {
    this.page = page;
    this.enterAccountInformationHeading = page.locator('div.login-form h2:has-text("Enter Account Information")');
    this.titleRadioButton = page.locator('#id_gender1');
    this.passwordInput = page.locator('#password');
    this.daySelect = page.locator('select[data-qa="days"]');
    this.monthSelect = page.locator('select[data-qa="months"]');
    this.yearSelect = page.locator('select[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    this.firstNameInput = page.locator('input[data-qa="first_name"]');
    this.lastNameInput = page.locator('input[data-qa="last_name"]');
    this.companyInput = page.locator('input[data-qa="company"]');
    this.addressInput = page.locator('input[data-qa="address"]');
    this.address2Input = page.locator('input[data-qa="address2"]');
    this.countrySelect = page.locator('select[data-qa="country"]');
    this.stateInput = page.locator('input[data-qa="state"]');
    this.cityInput = page.locator('input[data-qa="city"]');
    this.zipcodeInput = page.locator('input[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('h2:has-text("Account Created!")');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async verifyEnterAccountInformationVisible() {
    await expect(this.enterAccountInformationHeading).toBeVisible();
  }

  async fillAccountDetails() {
    await this.titleRadioButton.click();
    await this.passwordInput.fill('password123');
    await this.daySelect.selectOption('1');
    await this.monthSelect.selectOption('January');
    await this.yearSelect.selectOption('2000');
    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();
  }

  async fillAddressDetails() {
    await this.firstNameInput.fill('Test');
    await this.lastNameInput.fill('User');
    await this.companyInput.fill('Test Company');
    await this.addressInput.fill('Test Address');
    await this.address2Input.fill('Test Address2');
    await this.countrySelect.selectOption('United States');
    await this.stateInput.fill('Test State');
    await this.cityInput.fill('Test City');
    await this.zipcodeInput.fill('12345');
    await this.mobileNumberInput.fill('1234567890');
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedHeading).toBeVisible();
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}

module.exports = { SignupPage };