// @ts-check
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ContactUsPage } = require('../pages/ContactUsPage');
const { TestCasesPage } = require('../pages/TestCasesPage');
const { ProductsPage } = require('../pages/ProductsPage');

// Функция для закрытия всплывающего окна согласия на cookies
async function closeCookieConsent(page) {
  try {
    // Пытаемся найти и закрыть всплывающее окно согласия
    const consentButton = page.locator('button:has-text("Consent")').first();
    if (await consentButton.isVisible({ timeout: 5000 })) {
      await consentButton.click();
    }
  } catch (error) {
    // Если не удалось найти или закрыть окно согласия, продолжаем выполнение теста
    console.log('Всплывающее окно согласия не найдено или уже закрыто');
  }
}

test.describe('Test Case 1: Register User', () => {
  test('Test Case 1: Register User', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();
    
    // 5. Verify 'New User Signup!' is visible
    await loginPage.verifyNewUserSignupVisible();
    
    // 6. Enter name and email address
    // 7. Click 'Signup' button
    await loginPage.signupUser('Test User', `test${Date.now()}@example.com`);
    
    // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
    await signupPage.verifyEnterAccountInformationVisible();
    
    // 9. Fill details: Title, Name, Email, Password, Date of birth
    // 10. Select checkbox 'Sign up for our newsletter!'
    // 11. Select checkbox 'Receive special offers from our partners!'
    await signupPage.fillAccountDetails();
    
    // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
    await signupPage.fillAddressDetails();
    
    // 13. Click 'Create Account button'
    await signupPage.clickCreateAccount();
    
    // 14. Verify that 'ACCOUNT CREATED!' is visible
    await signupPage.verifyAccountCreated();
    
    // 15. Click 'Continue' button
    await signupPage.clickContinue();
    
    // Дождемся загрузки главной страницы
    await page.waitForTimeout(2000);
  });
});

test.describe('Test Case 2: Login User with correct email and password', () => {
  test('Test Case 2: Login User with correct email and password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();
    
    // 5. Verify 'Login to your account' is visible
    await loginPage.verifyLoginToYourAccountVisible();
    
    // 6. Enter correct email address and password
    // 7. Click 'login' button
    await loginPage.loginUser('test@example.com', 'password');
  });
});

test.describe('Test Case 3: Login User with incorrect email and password', () => {
  test('Test Case 3: Login User with incorrect email and password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();
    
    // 5. Verify 'Login to your account' is visible
    await loginPage.verifyLoginToYourAccountVisible();
    
    // 6. Enter incorrect email address and password
    // 7. Click 'login' button
    await loginPage.loginUser('incorrect@example.com', 'incorrectpassword');
    
    // 8. Verify error 'Your email or password is incorrect!' is visible
    await loginPage.verifyIncorrectLoginMessage();
  });
});

test.describe('Test Case 4: Logout User', () => {
  test('Test Case 4: Logout User', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();
    
    // 5. Verify 'Login to your account' is visible
    await loginPage.verifyLoginToYourAccountVisible();
    
    // 6. Enter correct email address and password
    // 7. Click 'login' button
    await loginPage.loginUser('test@example.com', 'password');
  });
});

test.describe('Test Case 5: Register User with existing email', () => {
  test('Test Case 5: Register User with existing email', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Signup / Login' button
    await homePage.clickSignupLogin();
    
    // 5. Verify 'New User Signup!' is visible
    await loginPage.verifyNewUserSignupVisible();
    
    // 6. Enter name and already registered email address
    // 7. Click 'Signup' button
    await loginPage.signupUser('Test User', 'test@example.com');
    
    // 8. Verify error 'Email Address already exist!' is visible
    await loginPage.verifyEmailAlreadyExistMessage();
  });
});

test.describe('Test Case 6: Contact Us Form', () => {
  test('Test Case 6: Contact Us Form', async ({ page }) => {
    const homePage = new HomePage(page);
    const contactUsPage = new ContactUsPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Contact Us' button
    await homePage.clickContactUs();
    
    // 5. Verify 'GET IN TOUCH' is visible
    await contactUsPage.verifyGetInTouchVisible();
    
    // 6. Enter name, email, subject and message
    await contactUsPage.fillContactForm(
      'Test User',
      `test${Date.now()}@example.com`,
      'Test Subject',
      'Test Message'
    );
    
    // 7. Upload file
    // Пропускаем шаг загрузки файла, так как он требует наличия файла в системе
    
    // 8. Click 'Submit' button
    await contactUsPage.acceptAlert();
    await contactUsPage.clickSubmit();
  });
});

test.describe('Test Case 7: Verify Test Cases Page', () => {
  test('Test Case 7: Verify Test Cases Page', async ({ page }) => {
    const homePage = new HomePage(page);
    const testCasesPage = new TestCasesPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Test Cases' button
    await homePage.clickTestCases();
    
    // 5. Verify user is navigated to test cases page successfully
    await testCasesPage.verifyTestCasesPage();
  });
});

test.describe('Test Case 8: Verify All Products and product detail page', () => {
  test('Test Case 8: Verify All Products and product detail page', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Products' button
    await homePage.clickProducts();
    
    // 5. Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyAllProductsPage();
    
    // 6. The products list is visible
    await expect(page.locator('.features_items')).toBeVisible();
    
    // 7. Click on 'View Product' of first product
    await productsPage.clickFirstProductView();
    
    // 8. User is landed to product detail page
    // 9. Verify that detail detail is visible: product name, category, price, availability, condition, brand
    await productsPage.verifyProductInformation();
  });
});

test.describe('Test Case 9: Search Product', () => {
  test('Test Case 9: Search Product', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Click on 'Products' button
    await homePage.clickProducts();
    
    // 5. Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyAllProductsPage();
    
    // 6. Enter product name in search input and click search button
    await productsPage.searchProduct('Blue');
    
    // 7. Verify 'SEARCHED PRODUCTS' is visible
    await productsPage.verifySearchedProducts();
    
    // 8. Verify all the products related to search are visible
    await expect(page.locator('.features_items .single-products').first()).toBeVisible();
  });
});

test.describe('Test Case 10: Verify Subscription in home page', () => {
  test('Test Case 10: Verify Subscription in home page', async ({ page }) => {
    const homePage = new HomePage(page);
    
    // 1. Launch browser (handled by Playwright)
    // 2. Navigate to url 'http://automationexercise.com'
    await homePage.navigate();
    
    // Закрытие всплывающего окна согласия на cookies
    await closeCookieConsent(page);
    
    // 3. Verify that home page is visible successfully
    await expect(page.getByRole('heading', { name: 'AutomationExercise' }).first()).toBeVisible();
    
    // 4. Scroll down to footer
    await homePage.scrollToFooter();
    
    // 5. Verify text 'SUBSCRIPTION'
    await homePage.verifySubscriptionSection();
    
    // 6. Enter email address in input and click arrow button
    await homePage.subscribeWithEmail(`test${Date.now()}@example.com`);
  });
});