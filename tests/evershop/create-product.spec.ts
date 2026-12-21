import { test, expect, Page } from '@playwright/test';
import { NewProductPage} from '../../src/new-product-page';
import { ProductPage} from '../../src/products-page';
import { CommonPage } from '../../src/common-page';

test('verify login succesfull', async ({ page }) => {
    let commonPage = new CommonPage(page);
    let newProductPage = new NewProductPage(page);
    let productPage = new ProductPage(page);

    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect (page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await commonPage.inputTextByLable('Email', 'test@gmail.com');
    //3. Input password
    await commonPage.inputTextByLable('Password', '1234567890');
    //4. Click sign in
    await commonPage.clickButtonByLabel('SIGN IN');
    //5. verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible(); 
    //6. Select menu "New Product"
    await commonPage.selectMenuByLabel('New Product');
    //7. Verify it's on page New Product
    await expect(page.getByText('Create a new product')).toBeVisible();
    //8. Input values
    const random = new Date().getTime();
    let productName = `Nike - ${random}`; //khi su dung > 3 lan thi moi dat ten bien
    await commonPage.inputTextByLable('Name', productName);
    await commonPage.inputTextByLable('SKU', `SKU-${random}`);
    await commonPage.inputTextByLable('Price', '200');
    await commonPage.inputTextByLable('Weight', '0.1');
    await commonPage.inputTextByLable('Quantity', '1');
    await commonPage.inputTextByLable('Url key', `giay-nike-${random}`);
    await commonPage.inputTextByLable('Meta title', 'Meta title');
    await commonPage.inputTextByLable('Meta keywords', 'Meta keywords');
    await commonPage.inputTextByLable('Meta description', 'Meta description');
    await commonPage.selectRadioOptionByLabel('Status', 'Disabled');
    await commonPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await commonPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await commonPage.selectRadioOptionByLabel('Stock availability', 'No');
    await commonPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await commonPage.selectDropdownOptionByLabel('Color', 'Black');
    await commonPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProductPage.selectCategoryByLabel('Men');
    await commonPage.uploadFileByLabel('Media', 'data/img/nike_white_black.webp');
    await commonPage.clickButtonByLabel('Save');
    await commonPage.verifyNotificationMessage('Product saved successfully!');
    await commonPage.selectMenuByLabel('Products');
    await productPage.searchProductByKeyword(random.toString());
    await productPage.viewProductByName(productName);
    await expect(page.getByText(`Editing ${productName}`)).toBeVisible();
    expect(await commonPage.GetInputValueByLable('Name')).toEqual(productName);
    expect(await commonPage.GetInputValueByLable('SKU')).toEqual(`SKU-${random}`);
    expect(await commonPage.GetInputValueByLable('Price')).toEqual('200');
    expect(await commonPage.GetInputValueByLable('Weight')).toEqual('0.1');
    expect(await commonPage.GetInputValueByLable('Quantity')).toEqual('1');
    expect(await commonPage.GetInputValueByLable('Url key')).toEqual(`giay-nike-${random}`);
    expect(await commonPage.GetInputValueByLable('Meta title')).toEqual('Meta title');
    expect(await commonPage.GetInputValueByLable('Meta keywords')).toEqual('Meta keywords');
    expect(await commonPage.GetInputValueByLable('Meta description')).toEqual('Meta description');
    //verify radio -> check ischecked / hoac get class

});