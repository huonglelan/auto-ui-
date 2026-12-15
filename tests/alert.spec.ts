import { test, expect, Page } from '@playwright/test';

test('verify alert', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/alerts');
  
});

async function verifyNotification(title: string, description: string, page: Page) {

}
