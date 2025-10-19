const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/login-page');

test('Login with standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  // Go to website
  await loginPage.goToLoginPage();
  
  // Login with standard user
  await loginPage.login('standard_user', 'secret_sauce');
  
  // Check if we see products (login successful)
  await expect(page.locator('.inventory_list')).toBeVisible();
});

test('Login with locked user shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goToLoginPage();
  await loginPage.login('locked_out_user', 'secret_sauce');
  
  // Check error message
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('locked out');
});