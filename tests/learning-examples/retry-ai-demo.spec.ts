import { test, expect } from '../fixtures/baseTest';

test('DEMO: Verify AI analysis after final retry', async ({ page }) => {

  await page.goto('/');

  // Intentional failure for retry demonstration
  await expect(page.locator('#incorrect_element'))
    .toBeVisible({ timeout: 3000 });

});