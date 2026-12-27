// spec: specs/saucedemo-core-test-plan.md

import { test, expect } from '@playwright/test';

test.describe('Cart Management', () => {
  test('Add a product and review the cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(2);
  });
});
