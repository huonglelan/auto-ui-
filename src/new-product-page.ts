import { Page } from '@playwright/test';

export async function selectCategoryByLabel(category: string, page: Page) {
    await page.getByRole('link', {name:'Select category'}).click();
    let searchCtegoriesLocator = page.getByPlaceholder('Search categories');
    await searchCtegoriesLocator.click();
    await searchCtegoriesLocator.clear();
    await searchCtegoriesLocator.fill(category);
    await page.keyboard.press('Enter');
    let categoryButtonXpath = `(//h3[normalize-space()='${category}']//following::button[normalize-space()='Select'])[1]`;
    await page.locator(categoryButtonXpath).click();
}