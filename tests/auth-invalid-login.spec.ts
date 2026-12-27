// spec: specs/saucedemo-core-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('Authentication', () => {
  test('Reject invalid login and preserve the form', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();

    await loginPage.submitBlankLogin();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();

    await loginPage.login('invalid_user', 'wrong_password');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByText(/Username and password do not match/)).toBeVisible();
  });
});
