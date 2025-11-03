
import { test, expect } from './fixtures';
import path from 'path';
test('Enrichment upload and start job', async ({ page }) => {
  await page.goto('/');
  // Login via UI or API - here assume UI
  await page.goto('/login');
  // Use test account; replace with env var or create via API in setup
  await page.fill('input[name="email"]', process.env.TEST_EMAIL || 'testuser@example.com');
  await page.fill('input[name="password"]', process.env.TEST_PASSWORD || 'Test@12345');
  await page.click('button[type=submit]');
  await page.waitForLoadState('networkidle');
  await page.goto('/enrichment');
  const fileInput = await page.$('input[type="file"]');
  const filePath = path.resolve(__dirname, '../../Test_File.csv');
  await fileInput.setInputFiles(filePath);
  await page.click('text=Start Enrichment');
  // wait for job queued message or status
  await page.waitForSelector('text=Job queued', { timeout: 15000 });
  await expect(page.locator('text=Job queued')).toBeVisible();
});
