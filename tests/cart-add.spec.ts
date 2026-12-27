// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';

test.describe('Cart Management', () => {
  test('Add a product and review the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpack();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await inventoryPage.openCart();

    await expect(cartPage.heading).toBeVisible();
    await expect(cartPage.backpack).toBeVisible();
    await expect(page.getByText('$29.99')).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    await cartPage.continueShopping();
    await inventoryPage.addBikeLight();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
    await inventoryPage.openCart();

    await expect(cartPage.backpack).toBeVisible();
    await expect(cartPage.bikeLight).toBeVisible();
    await expect(cartPage.removeButtons).toHaveCount(2);
  });
});
