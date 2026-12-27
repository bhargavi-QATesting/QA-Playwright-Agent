// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';

test.describe('Session and Navigation', () => {
  test('Close menu and use reset app state', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpack();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    await inventoryPage.resetAppState();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    await inventoryPage.closeMenu();
    await page.reload();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();

    await inventoryPage.navigateToAllItems();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
  });
});
