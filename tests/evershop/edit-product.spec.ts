import { test, expect, Page } from '@playwright/test';
import { NewProductPage} from '../../src/pages/new-product-page';
import { ProductPage} from '../../src/pages/products-page';
import { LoginPage } from '../../src/pages/login-page';
import { DashboardPage } from '../../src/pages/dashboard';
import { EditProductPage } from '../../src/pages/edit-product-page';
import createProductBody from '../../data/products/create-new-product-data.json'
import { LOGIN_URL } from '../../src/utils/constants-utils';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let newProductPage: NewProductPage;
let productPage: ProductPage;
let editProductPage: EditProductPage;

test.beforeEach('Before each', async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    newProductPage = new NewProductPage(page);
    productPage = new ProductPage(page);
    editProductPage = new EditProductPage(page);
    await page.goto(LOGIN_URL);
    await loginPage.onPage();
    await loginPage.login()
    await dashboardPage.onPage();
})

test('verify edit product succesfull', async ({ }) => {
    let productData = await newProductPage.createProductApi(createProductBody)
    await productPage.selectMenuByLabel('Products');
    await productPage.onPage();
    await productPage.searchProductByKeyword(productData.random.toString());
    await productPage.viewProductByName(productData.requestBody.name);
    await editProductPage.oneEditPage(productData.requestBody.name);
    await editProductPage.inputTextByLable('Name', `${productData.requestBody.name}-edited`);
    await editProductPage.clickButtonByLabel('Save');
    await editProductPage.verifyNotificationMessage('Product saved successfully!');
    //Sau khi edit thành công -> verfiy màn hình danh sách -> verfiy chi tiết 
    await productPage.selectMenuByLabel('Products');
    await productPage.onPage();
    await productPage.searchProductByKeyword(productData.random.toString());
    await productPage.viewProductByName(`${productData.requestBody.name}-edited`);
    expect(await editProductPage.GetInputValueByLable('Name')).toEqual(`${productData.requestBody.name}-edited`);
    expect(await editProductPage.GetInputValueByLable('SKU')).toEqual(`SKU-${productData.random}`);
    expect(await editProductPage.GetInputValueByLable('Price')).toEqual('200');
    expect(await editProductPage.GetInputValueByLable('Weight')).toEqual('0.1');
    expect(await editProductPage.GetInputValueByLable('Quantity')).toEqual('1');
    expect(await editProductPage.GetInputValueByLable('Url key')).toEqual(`nike-${productData.random}`);
    expect(await editProductPage.GetInputValueByLable('Meta title')).toEqual('Meta title');
    expect(await editProductPage.GetInputValueByLable('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.GetInputValueByLable('Meta description')).toEqual('Meta description');
    await editProductPage.deleteProductByApi();
});

