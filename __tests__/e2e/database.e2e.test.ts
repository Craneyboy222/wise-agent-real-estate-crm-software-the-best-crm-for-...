import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('should create a user and retrieve it', async ({ page }) => {
    await page.goto('/users');
    await page.click('text=Create User');
    await page.fill('input[name="name"]', 'Charlie');
    await page.fill('input[name="email"]', 'charlie@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('text=Submit');

    await page.goto('/users');
    const user = await page.$('text=Charlie');
    expect(user).not.toBeNull();
  });

  test('should create a contact and retrieve it', async ({ page }) => {
    await page.goto('/contacts');
    await page.click('text=Create Contact');
    await page.fill('input[name="name"]', 'Daniel');
    await page.fill('input[name="email"]', 'daniel@example.com');
    await page.fill('input[name="phone"]', '1231231234');
    await page.click('text=Submit');

    await page.goto('/contacts');
    const contact = await page.$('text=Daniel');
    expect(contact).not.toBeNull();
  });
});