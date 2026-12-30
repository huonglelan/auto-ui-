import { expect, Page } from '@playwright/test';
import { CommonPage } from './common-page';
import * as allure from "allure-js-commons";

export class ProductPage extends CommonPage{
    constructor(page: Page){
        super(page);
    }

    async onPage() {
        await allure.step(`Verify user is on New Product page`, async () => {
            let xpath = `//h1[contains(concat(' ', @class, ' '), ' page-heading-title ') and normalize-space()='Products']`;
            await expect(this.page.locator(xpath)).toBeVisible();
        }) 
    }

    async searchProductByKeyword(keyword: string) {
        await allure.step(`Verify user is on New Product page`, async () => {
            let searchBoxLocator = this.page.locator('#keyword');
            await searchBoxLocator.click();
            await searchBoxLocator.clear();
            await searchBoxLocator.fill(keyword);
         await this.page.keyboard.press('Enter');
        })            
    }

    async viewProductByName(name: string) {
        await allure.step(`View product "${name}"`, async () => {
            await this.page.getByRole('link', {name: name}).click();
        })
    }
}