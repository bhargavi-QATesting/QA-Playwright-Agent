import { Locator, Page } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;
  readonly name: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name = page.getByText('Sauce Labs Backpack', { exact: true });
    this.price = page.getByText('$29.99');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
  }

  async openBackpack(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory-item.html?id=4');
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
