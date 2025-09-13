// @ts-check
const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.allProductsHeading = page.locator('h2.title:has-text("All Products")');
    this.searchProductInput = page.locator('#search_product');
    this.submitSearchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.locator('h2.title:has-text("Searched Products")');
    this.firstProductViewButton = page.locator(':nth-match(.single-products .productinfo a, 1)');
    this.productInformation = page.locator('.product-information');
    this.productName = page.locator('.product-information h2');
  }

  async verifyAllProductsPage() {
    await expect(this.allProductsHeading).toBeVisible();
  }

  async searchProduct(productName) {
    await this.searchProductInput.fill(productName);
    await this.submitSearchButton.click();
  }

  async verifySearchedProducts() {
    await expect(this.searchedProductsHeading).toBeVisible();
  }

  async clickFirstProductView() {
    await this.firstProductViewButton.click();
  }

  async verifyProductInformation() {
    await expect(this.productInformation).toBeVisible();
    await expect(this.productName).toBeVisible();
  }
}

module.exports = { ProductsPage };