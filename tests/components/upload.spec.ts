import { test, expect, Page } from '@playwright/test';
import * as path from 'path';

test('verify upload file', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/upload');
  await uploadFileByLabel('Upload File', 'data/img/listening.jpg', page);
  await expect(page.getByText('listening.jpg')).toBeVisible();
});

async function uploadFileByLabel(label: string, filePath: string, page: Page) {
  const absolutePath = path.join(process.cwd(), filePath);
  const uploadXpath = `(//label[normalize-space()='${label}']//following::input[@type='file'])[1]`;
  await page.locator(uploadXpath).setInputFiles(absolutePath);
}