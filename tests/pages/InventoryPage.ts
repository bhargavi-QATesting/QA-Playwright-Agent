import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly sort: Locator;
  readonly inventoryItems: Locator;
  readonly cart: Locator;
  readonly firstInventoryItemName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Products', { exact: true });
    this.sort = page.getByRole('combobox', { name: 'Sort products' });
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cart = page.locator('[data-test="shopping-cart-link"]');
    this.firstInventoryItemName = page.locator('[data-test="inventory-item-name"]').first();
  }

  async addBackpack(): Promise<void> {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async addBikeLight(): Promise<void> {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sort.selectOption(value);
  }

  async openCart(): Promise<void> {
    await this.cart.click();
  }

  async openMenu(): Promise<void> {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
  }

  async closeMenu(): Promise<void> {
    await this.page.getByRole('button', { name: 'Close Menu' }).click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.page.getByRole('button', { name: 'Logout' }).click();
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.page.getByRole('button', { name: 'Reset App State' }).click();
  }

  async navigateToAllItems(): Promise<void> {
    await this.openMenu();
    await this.page.getByRole('button', { name: 'All Items' }).click();
  }
}
