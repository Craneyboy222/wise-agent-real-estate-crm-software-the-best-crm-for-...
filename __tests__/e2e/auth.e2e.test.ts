import { test, expect } from '@playwright/test';

test.describe('Authentication Tests', () => {
  test('should allow a user to log in', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://example.com/dashboard');
  });

  test('should not allow invalid login', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'wronguser@example.com');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText('Invalid credentials');
  });
});