import { test, expect } from '@playwright/test';

test.describe('User End-to-End Tests', () => {
  test('User can view profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePass123');
    await page.click('button[type="submit"]');
    await page.goto('/profile');
    await expect(page.locator('#username')).toHaveText('testuser');
  });

  test('User can book a sun bed', async ({ page }) => {
    await page.goto('/beaches');
    await page.click('.beach-item:first-child .view-details');
    await page.click('.sunbed-item:first-child .book-now');
    await page.fill('#booking-date', '2023-10-10');
    await page.click('button[type="submit"]');
    await expect(page).toHaveText('Booking Confirmed');
  });
});