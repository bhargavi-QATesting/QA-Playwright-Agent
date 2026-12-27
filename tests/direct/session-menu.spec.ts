// spec: specs/saucedemo-core-test-plan.md

import { test, expect } from '@playwright/test';

test.describe('Session and Navigation', () => {
  test('Close menu and use reset app state', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Reset App State' }).click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    await page.getByRole('button', { name: 'Close Menu' }).click();
    await page.reload();
    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();

    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'All Items' }).click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });
});
