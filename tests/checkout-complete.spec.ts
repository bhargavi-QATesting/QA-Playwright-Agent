// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutInformationPage } from './pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from './pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from './pages/CheckoutCompletePage';

test.describe('Checkout', () => {
  test('Complete checkout with valid customer details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpack();
    await inventoryPage.openCart();
    await cartPage.checkout();

    await expect(informationPage.heading).toBeVisible();
    await informationPage.continue();
    await expect(page.getByText('Error: First Name is required')).toBeVisible();

    await informationPage.fillCustomer('Alex', 'Tester', '12345');
    await informationPage.continue();

    await expect(overviewPage.heading).toBeVisible();
    await expect(overviewPage.backpack).toBeVisible();
    await expect(overviewPage.itemTotal).toBeVisible();
    await expect(overviewPage.tax).toBeVisible();
    await expect(overviewPage.total).toBeVisible();

    await overviewPage.finish();

    await expect(completePage.heading).toBeVisible();
    await expect(completePage.thankYouHeading).toBeVisible();
    await expect(completePage.dispatchMessage).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    await completePage.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
