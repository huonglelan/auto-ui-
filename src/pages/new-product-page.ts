import { Page } from '@playwright/test';
import { CommonPage } from './common-page';

export class NewProductPage extends CommonPage{
    constructor(page: Page){
        super(page);
    }

    async selectCategoryByLabel(category: string) {
    await this.page.getByRole('link', {name:'Select category'}).click();
    let searchCtegoriesLocator = this.page.getByPlaceholder('Search categories');
    await searchCtegoriesLocator.click();
    await searchCtegoriesLocator.clear();
    await searchCtegoriesLocator.fill(category);
    await this.page.keyboard.press('Enter');
    let categoryButtonXpath = `(//h3[normalize-space()='${category}']//following::button[normalize-space()='Select'])[1]`;
    await this.page.locator(categoryButtonXpath).click();
}
}