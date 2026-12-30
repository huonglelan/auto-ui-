import { expect, Page, request } from '@playwright/test';
import { NewProductPage } from "./new-product-page";
import { BASE_URL } from '../utils/constants-utils';
import * as allure from "allure-js-commons";

export class EditProductPage extends NewProductPage{
    constructor(page: Page) {
        super(page);
    }

    async oneEditPage(productName: string) {
        await allure.step(`Verify on edit page of product "${productName}`, async () => {
            await expect(this.page.getByText(`Editing ${productName}`)).toBeVisible();
        })        
    }

    getProductId(){
        //http://localhost:3000/admin/products/edit/29768d34-5dde-45bc-b2c3-589897ad2e1e
        let url = this.page.url();
        let urlPiecies = url.split('/');
        return urlPiecies[urlPiecies.length - 1];
    }

    async deleteProductByApi(){
        let productId = this.getProductId()
        let requestCookie = await this.getCookies();
        let req = await request.newContext();
        await req.delete(`${BASE_URL}/api/products/${productId}`, {
            headers: {
                'Cookie': requestCookie
            }
        });
    }
}