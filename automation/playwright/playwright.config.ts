
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: { timeout: 5000 },
  use: {
    headless: true,
    baseURL: process.env.BASE_URL || 'https://enrichminion.vercel.app',
    trace: 'on-first-retry',
  },
});
