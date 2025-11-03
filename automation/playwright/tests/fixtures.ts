
import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  apiContext: async ({ request }, use) => {
    // create api context wrapper for login via API if needed
    await use(request);
  },
});

export { expect };
