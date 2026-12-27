import { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backpack: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Checkout: Overview');
    this.backpack = page.getByText('Sauce Labs Backpack', { exact: true });
    this.itemTotal = page.getByText('Item total: $29.99');
    this.tax = page.getByText('Tax: $2.40');
    this.total = page.getByText('Total: $32.39');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
