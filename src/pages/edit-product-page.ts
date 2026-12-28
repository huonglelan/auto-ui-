import { expect, Page, request } from '@playwright/test';
import { NewProductPage } from "./new-product-page";
import { BASE_URL } from '../utils/constants-utils';

export class EditProductPage extends NewProductPage{
    constructor(page: Page) {
        super(page);
    }

    async oneEditPage(productName: string) {
        await expect(this.page.getByText(`Editing ${productName}`)).toBeVisible();
    }

    getProductId(){
        //http://localhost:3000/admin/products/edit/29768d34-5dde-45bc-b2c3-589897ad2e1e
        let url = this.page.url();
        let urlPiecies = url.split('/');
        return urlPiecies[urlPiecies.length - 1];
    }

    async deleteProductByApi(){
        let productId = this.getProductId()
        let cookies = await this.page.context().cookies();
        let asid = cookies.find(obj=> obj.name == 'asid');
        let sid = cookies.find(ojb=> ojb.name == 'sid')
        let requestCookie = `asid=${asid?.value};sid=${sid?.value};`
        let req = await request.newContext();
        await req.delete(`${BASE_URL}/api/products/${productId}`, {
            headers: {
                'Cookie': requestCookie
            }
        });
    }
}