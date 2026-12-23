import { expect, Page } from '@playwright/test';
import { CommonPage } from './common-page';

export class NewProductPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async selectCategoryByLabel(category: string) {
        await this.page.getByRole('link', { name: 'Select category' }).click();

        const searchCategoriesInput = this.page.getByPlaceholder('Search categories');
        await searchCategoriesInput.fill(category);
        await searchCategoriesInput.press('Enter');

        const selectButtonXpath = `(//h3[normalize-space()='${category}']//following::button[normalize-space()='Select'])[1]`;
        await this.page.locator(selectButtonXpath).click();
    } 

    async onPage() {
        await expect(this.page.getByText('Create a new product')).toBeVisible();
    }
}