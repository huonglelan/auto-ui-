import { test, expect, Page } from '@playwright/test';

test('verify transfer', async ({ page }) => {
  await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/transfer');
  
  let items = ['Apple','Banana','Kiwi'];
  await transferItemByLabel('Transfer',items, 'Source', page);
  let currentSourceItems = await getCurrentItemOfPanleByLabel('Transfer', 'Source', page);
  let currentTargetItems = await getCurrentItemOfPanleByLabel('Transfer', 'Target', page);
  expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
  expect(currentTargetItems).toEqual(expect.arrayContaining(items));

  items = ['Orange','Pineapple']
  await transferItemByLabel('Transfer',items,'Target',page);
  currentSourceItems = await getCurrentItemOfPanleByLabel('Transfer', 'Target', page);
  currentTargetItems = await getCurrentItemOfPanleByLabel('Transfer', 'Source', page);
  expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
  expect(currentTargetItems).toEqual(expect.arrayContaining(items));
  await page.waitForTimeout(2000);

});

async function transferItemByLabel(label: string, items: string[], source: 'Source'| 'Target', page: Page) {
  let transferSourcePanelXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-transfer-section ') and 
  .//*[contains(concat(' ',@class,' '),' ant-transfer-list-header-title ') and normalize-space()='${source}']][1]`;
  let transferSourcePanelLocator = page.locator(transferSourcePanelXpath);
  for(let item of items){
    let itemXpath = `//li[normalize-space()='${item}']`;
    await transferSourcePanelLocator.locator(itemXpath).click();
  }
  let direction = source === 'Source' ? 'right' : 'left';
  let moveToTargetButtonXpath = `//button[.//span[@aria-label='${direction}']]`;
  await page.locator(moveToTargetButtonXpath).click();
}

// async function transferItemByLabelToSource(label: string, items: string[], page: Page) {
//   let transferSourcePanelXpath = `//label[normalize-space()='Transfer']//following::div[contains(concat(' ',@class,' '),' ant-transfer-section ') and 
//   .//*[contains(concat(' ',@class,' '),' ant-transfer-list-header-title ') and normalize-space()='Target']][1]`;
//   let transferSourcePanelLocator = page.locator(transferSourcePanelXpath);
//   for(let item of items){
//     let itemXpath = `//li[normalize-space()='${item}']`;
//     await transferSourcePanelLocator.locator(itemXpath).click();
//   }
//   let moveToTargetButtonXpath = `//button[.//span[@aria-label='left']]`;
//   await page.locator(moveToTargetButtonXpath).click();
// }

async function getCurrentItemOfPanleByLabel(label:string, panel: 'Source'| 'Target', page: Page) {
  let transferSourcePanelXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-transfer-section ') and 
  .//*[contains(concat(' ',@class,' '),' ant-transfer-list-header-title ') and normalize-space()='${panel}']][1]`;
  let transferSourcePanelLocator = page.locator(transferSourcePanelXpath);
  return await transferSourcePanelLocator.locator('li').allTextContents();
}