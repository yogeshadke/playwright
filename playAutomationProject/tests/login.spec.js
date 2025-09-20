
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage.js';
import { LoginActions } from '../Actions/LoginActions.js';

test.describe('Login Feature', () => {

  test('User can login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginActions = new LoginActions(loginPage);
    await loginPage.goto();
    await expect(loginPage.loginModalButton).toBeVisible();
    await loginPage.openLoginModal();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await loginActions.login('rok@yopmail.com', 'test123');
    await expect(page.locator('#logout2')).toBeVisible();
  });


  test('User cannot login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginActions = new LoginActions(loginPage);
    await loginPage.goto();
    await expect(loginPage.loginModalButton).toBeVisible();
    await loginPage.openLoginModal();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await loginActions.login('invalid@yopmail.com', 'wrongpass');
    // Wait for alert and check message
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('User does not exist.');
      await dialog.accept();
    });
  });


  test('User cannot login with empty fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginActions = new LoginActions(loginPage);
    await loginPage.goto();
    await expect(loginPage.loginModalButton).toBeVisible();
    await loginPage.openLoginModal();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await loginActions.login('', '');
    // Wait for alert and check message
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Please fill out Username and Password.');
      await dialog.accept();
    });
  });

  test('User can logout after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loginActions = new LoginActions(loginPage);
    await loginPage.goto();
    await expect(loginPage.loginModalButton).toBeVisible();
    await loginPage.openLoginModal();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await loginActions.login('rok@yopmail.com', 'test123');
    await expect(page.locator('#logout2')).toBeVisible();
    await page.click('#logout2');
    await expect(page.locator('#login2')).toBeVisible();
  });
});
