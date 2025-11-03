
import { test, expect } from './fixtures';
test('Signup -> Login -> Logout', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Sign Up');
  await page.fill('input[name="name"]', 'QA Tester');
  const email = `qa${Date.now()}@example.com`;
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', 'Test@12345');
  await page.fill('input[name="confirmPassword"]', 'Test@12345');
  await page.click('button[type=submit]');
  // Wait for navigation or success message
  await page.waitForLoadState('networkidle');
  // Try login
  await page.goto('/login');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', 'Test@12345');
  await page.click('button[type=submit]');
  await page.waitForLoadState('networkidle');
  // Assert protected route access
  await page.goto('/enrichment');
  await expect(page).toHaveURL(/enrich|enrichment/);
  // Logout
  await page.click('text=Logout');
  await expect(page).toHaveURL(/login|signin/);
});
