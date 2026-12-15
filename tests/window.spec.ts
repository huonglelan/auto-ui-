import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from './elements/button.spec';

test('verify window', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/windows');
  await clickButtonByLabel('Open New Tab', page);
  
  await expect(page.getByText('')).toBeVisible();
});
