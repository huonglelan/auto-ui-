import { test, expect, Page } from '@playwright/test';
import { NewProductPage} from '../../src/pages/new-product-page';
import { ProductPage} from '../../src/pages/products-page';
import { LoginPage } from '../../src/pages/login-page';
import { DashboardPage } from '../../src/pages/dashboard';
import { EditProductPage } from '../../src/pages/edit-product-page';

test('verify login succesfull', async ({ page }) => {
    let loginPage = new LoginPage(page);
    let dashboardPage = new DashboardPage(page);
    let newProductPage = new NewProductPage(page);
    let productPage = new ProductPage(page);
    let editProductPage = new EditProductPage(page);

    await page.goto('http://localhost:3000/admin/login');
    await loginPage.onPage();
    await loginPage.inputTextByLable('Email', 'test@gmail.com');
    await loginPage.inputTextByLable('Password', '1234567890');
    await loginPage.clickButtonByLabel('SIGN IN');
    await dashboardPage.onPage();
    await dashboardPage.selectMenuByLabel('New Product');
    await newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Nike - ${random}`; //khi su dung > 3 lan thi moi dat ten bien
    await newProductPage.inputTextByLable('Name', productName);
    await newProductPage.inputTextByLable('SKU', `SKU-${random}`);
    await newProductPage.inputTextByLable('Price', '200');
    await newProductPage.inputTextByLable('Weight', '0.1');
    await newProductPage.inputTextByLable('Quantity', '1');
    await newProductPage.inputTextByLable('Url key', `giay-nike-${random}`);
    await newProductPage.inputTextByLable('Meta title', 'Meta title');
    await newProductPage.inputTextByLable('Meta keywords', 'Meta keywords');
    await newProductPage.inputTextByLable('Meta description', 'Meta description');
    await newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProductPage.selectCategoryByLabel('Men');
    await newProductPage.uploadFileByLabel('Media', 'data/img/nike_white_black.webp');
    await newProductPage.clickButtonByLabel('Save');
    await newProductPage.verifyNotificationMessage('Product saved successfully!');
    await productPage.selectMenuByLabel('Products');
    await productPage.onPage();
    await productPage.searchProductByKeyword(random.toString());
    await productPage.viewProductByName(productName);
    await editProductPage.oneEditPage(productName);
    expect(await editProductPage.GetInputValueByLable('Name')).toEqual(productName);
    expect(await editProductPage.GetInputValueByLable('SKU')).toEqual(`SKU-${random}`);
    expect(await editProductPage.GetInputValueByLable('Price')).toEqual('200');
    expect(await editProductPage.GetInputValueByLable('Weight')).toEqual('0.1');
    expect(await editProductPage.GetInputValueByLable('Quantity')).toEqual('1');
    expect(await editProductPage.GetInputValueByLable('Url key')).toEqual(`giay-nike-${random}`);
    expect(await editProductPage.GetInputValueByLable('Meta title')).toEqual('Meta title');
    expect(await editProductPage.GetInputValueByLable('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.GetInputValueByLable('Meta description')).toEqual('Meta description');
    //verify radio -> check ischecked / hoac get class

});