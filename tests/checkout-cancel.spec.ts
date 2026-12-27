// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutInformationPage } from './pages/CheckoutInformationPage';

test.describe('Checkout', () => {
  test('Cancel checkout without completing the purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpack();
    await inventoryPage.openCart();
    await cartPage.checkout();

    await expect(informationPage.heading).toBeVisible();
    await informationPage.fillCustomer('Alex', 'Tester', '12345');
    await informationPage.cancel();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.backpack).toBeVisible();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  });
});
