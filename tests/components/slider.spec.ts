import { test, expect, Page } from '@playwright/test';

let inputs = [11, 59];
for(let input of inputs){
  test(`verify slider with value: ${input}`, async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/slider');
  await selectSliderValueByLabel('Volume',input,page);
  await expect(page.getByText(`Current value: ${input}`)).toBeVisible();
  });
}

async function selectSliderValueByLabel(label: string, input: number, page: Page) {
  let slideXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-slider-rail ')])[1]`;
  let silderLocator = page.locator(slideXpath);
  let boundingBox = await silderLocator.boundingBox();
  let x = boundingBox?.x ?? 0;
  let y = boundingBox?.y ?? 0;
  let width = boundingBox?.width ?? 0;
  let heigh = boundingBox?.height ?? 0;
  let beClickedX = x + width / 100 * input;
  let beClickedY = y + heigh/2;
  await page.mouse.click(beClickedX,beClickedY);
}

