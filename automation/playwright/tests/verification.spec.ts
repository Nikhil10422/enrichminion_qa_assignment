
import { test, expect } from './fixtures';
test('Verify single email', async ({ page }) => {
  await page.goto('/');
  await page.goto('/verify');
  await page.fill('input[name="email"]', 'someone@example.com');
  await page.click('text=Verify');
  await page.waitForSelector('.verification-status', { timeout: 10000 });
  const status = await page.locator('.verification-status').first().innerText();
  expect(['valid','invalid','unknown']).toContain(status.toLowerCase());
});
