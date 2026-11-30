import { test, expect, Page } from '@playwright/test';

test('verify switch', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/switch');
  await selectSwitchByLabel('Enable Feature','on',page);
  await expect(page.getByText('Current Value: true')).toBeVisible();
});

async function selectSwitchByLabel(label: string, action: 'on'|'off', page: Page) {
  let xpath = `(//label[normalize-space()='Enable Feature']//following::button[@role='switch'])[1]`;
  let switchLocator = page.locator(xpath);
  let currentStatus = await switchLocator.getAttribute('aria-checked');
  if((currentStatus == 'true' && action == 'off') || (currentStatus == 'false' && action == 'on')) {
    await switchLocator.click();
  }
}

