import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User can register, login, and book a sunbed', async ({ page }) => {
    await page.goto('http://localhost:3000/register');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="email"]', 'e2euser@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    await page.goto('http://localhost:3000/beaches');
    await page.click('text=Sunny Beach');
    await page.click('text=Book Now');
    await page.fill('input[name="booking_date"]', '2023-12-25');
    await page.click('button[type="submit"]');

    const confirmation = await page.locator('text=Booking Confirmed').first();
    await expect(confirmation).toBeVisible();
  });
});