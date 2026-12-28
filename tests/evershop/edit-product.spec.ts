import { test, expect, Page } from '@playwright/test';
import { NewProductPage} from '../../src/pages/new-product-page';
import { ProductPage} from '../../src/pages/products-page';
import { LoginPage } from '../../src/pages/login-page';
import { DashboardPage } from '../../src/pages/dashboard';
import { EditProductPage } from '../../src/pages/edit-product-page';
import createProductBody from '../../data/products/create-new-product-data.json'
import { LOGIN_URL } from '../../src/utils/constants-utils';
import { UiManager } from '../../src/pages/ui-manager';

let ui: UiManager;

test.beforeEach('Before each', async ({ page }) => {
    ui = new UiManager(page);
    await page.goto(LOGIN_URL);
    await ui.loginPage.onPage();
    await ui.loginPage.login()
    await ui.dashboardPage.onPage();
})

test('verify edit product succesfull', async ({ }) => {
    let productData = await ui.newProductPage.createProductApi(createProductBody)
    await ui.productPage.selectMenuByLabel('Products');
    await ui.productPage.onPage();
    await ui.productPage.searchProductByKeyword(productData.random.toString());
    await ui.productPage.viewProductByName(productData.requestBody.name);
    await ui.editProductPage.oneEditPage(productData.requestBody.name);
    await ui.editProductPage.inputTextByLable('Name', `${productData.requestBody.name}-edited`);
    await ui.editProductPage.clickButtonByLabel('Save');
    await ui.editProductPage.verifyNotificationMessage('Product saved successfully!');
    //Sau khi edit thành công -> verfiy màn hình danh sách -> verfiy chi tiết 
    await ui.productPage.selectMenuByLabel('Products');
    await ui.productPage.onPage();
    await ui.productPage.searchProductByKeyword(productData.random.toString());
    await ui.productPage.viewProductByName(`${productData.requestBody.name}-edited`);
    expect(await ui.editProductPage.GetInputValueByLable('Name')).toEqual(`${productData.requestBody.name}-edited`);
    expect(await ui.editProductPage.GetInputValueByLable('SKU')).toEqual(`SKU-${productData.random}`);
    expect(await ui.editProductPage.GetInputValueByLable('Price')).toEqual('200');
    expect(await ui.editProductPage.GetInputValueByLable('Weight')).toEqual('0.1');
    expect(await ui.editProductPage.GetInputValueByLable('Quantity')).toEqual('1');
    expect(await ui.editProductPage.GetInputValueByLable('Url key')).toEqual(`nike-${productData.random}`);
    expect(await ui.editProductPage.GetInputValueByLable('Meta title')).toEqual('Meta title');
    expect(await ui.editProductPage.GetInputValueByLable('Meta keywords')).toEqual('Meta keywords');
    expect(await ui.editProductPage.GetInputValueByLable('Meta description')).toEqual('Meta description');
    await ui.editProductPage.deleteProductByApi();
});

