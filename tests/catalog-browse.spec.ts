// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

test.describe('Catalog Browsing and Product Selection', () => {
  test('Sort and inspect the product catalog', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const detailPage = new ProductDetailPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.sort).toBeVisible();

    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.firstInventoryItemName).toHaveText('Sauce Labs Onesie');

    await inventoryPage.sortBy('az');
    await detailPage.openBackpack();

    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(detailPage.name).toBeVisible();
    await expect(detailPage.price).toBeVisible();
    await expect(detailPage.addToCartButton).toBeVisible();

    await detailPage.backToProducts();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.sort).toHaveValue('az');
  });
});
