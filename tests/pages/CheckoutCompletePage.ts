import { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly thankYouHeading: Locator;
  readonly dispatchMessage: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Checkout: Complete!');
    this.thankYouHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchMessage = page.getByText(/order has been dispatched/);
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
