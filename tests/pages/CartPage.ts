import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backpack: Locator;
  readonly bikeLight: Locator;
  readonly removeButtons: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Your Cart', { exact: true });
    this.backpack = page.getByText('Sauce Labs Backpack', { exact: true });
    this.bikeLight = page.getByText('Sauce Labs Bike Light', { exact: true });
    this.removeButtons = page.getByRole('button', { name: 'Remove' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async removeBikeLight(): Promise<void> {
    await this.page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
