import { expect, Page, request } from '@playwright/test';
import { CommonPage } from './common-page';
import { CREATE_PRODUCT_API } from '../utils/constants-utils';

export class NewProductPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }
    
    async onPage() {
        await expect(this.page.getByText('Create a new product')).toBeVisible();
    }

    async selectCategoryByLabel(category: string) {
        await this.page.getByRole('link', { name: 'Select category' }).click();

        const searchCategoriesInput = this.page.getByPlaceholder('Search categories');
        await searchCategoriesInput.fill(category);
        await searchCategoriesInput.press('Enter');

        const selectButtonXpath = `(//h3[normalize-space()='${category}']//following::button[normalize-space()='Select'])[1]`;
        await this.page.locator(selectButtonXpath).click();
    }

    async createProductApi(requestBody: any) {
        const random = new Date().getTime();
        let productName = `Nike - ${random}`;
        let sku = `SKU-${random}`;
        let urlkey = `nike-${random}`;
        requestBody.name = productName;
        requestBody.sku = sku;
        requestBody.url_key = urlkey;
        let cookies = await this.page.context().cookies();
        let asid = cookies.find(obj=> obj.name == 'asid');
        let sid = cookies.find(ojb=> ojb.name == 'sid')
        let requestCookie = `asid=${asid?.value};sid=${sid?.value};`
        let req = await request.newContext();
        await req.post(CREATE_PRODUCT_API, {
            headers: {
                'Cookie': requestCookie,
                'Content-Type': 'application/json'
            },
            data: requestBody
        });
        return {
            random: random,
            requestBody: requestBody
        }
    }

}