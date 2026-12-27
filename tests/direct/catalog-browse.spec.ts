// spec: specs/saucedemo-core-test-plan.md

import { test, expect } from '@playwright/test';

test.describe('Catalog Browsing and Product Selection', () => {
  test('Sort and inspect the product catalog', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();

    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Sauce Labs Onesie');

    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('az');
    await page.goto('https://www.saucedemo.com/inventory-item.html?id=4');

    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveValue('az');
  });
});
