import { test, expect, Page } from '@playwright/test';
import { adminTest } from '../../src/fixtures/admin-fixture';

adminTest('Verify create product succesfull', async ({ ui }) => {
    await ui.dashboardPage.selectMenuByLabel('New Product');
    await ui.newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Nike - ${random}`; //khi su dung > 3 lan thi moi dat ten bien
    await ui.newProductPage.inputTextByLable('Name', productName);
    await ui.newProductPage.inputTextByLable('SKU', `SKU-${random}`);
    await ui.newProductPage.inputTextByLable('Price', '200');
    await ui.newProductPage.inputTextByLable('Weight', '0.1');
    await ui.newProductPage.inputTextByLable('Quantity', '1');
    await ui.newProductPage.inputTextByLable('Url key', `giay-nike-${random}`);
    await ui.newProductPage.inputTextByLable('Meta title', 'Meta title');
    await ui.newProductPage.inputTextByLable('Meta keywords', 'Meta keywords');
    await ui.newProductPage.inputTextByLable('Meta description', 'Meta description');
    await ui.newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await ui.newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await ui.newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await ui.newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await ui.newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await ui.newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await ui.newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await ui.newProductPage.selectCategoryByLabel('Men');
    await ui.newProductPage.uploadFileByLabel('Media', 'data/img/nike_white_black.webp');
    await ui.newProductPage.clickButtonByLabel('Save');
    await ui.newProductPage.verifyNotificationMessage('Product saved successfully!');
    await ui.productPage.selectMenuByLabel('Products');
    await ui.productPage.onPage();
    await ui.productPage.searchProductByKeyword(random.toString());
    await ui.productPage.viewProductByName(productName);
    await ui.editProductPage.oneEditPage(productName);
    expect(await ui.editProductPage.GetInputValueByLable('Name')).toEqual(productName);
    expect(await ui.editProductPage.GetInputValueByLable('SKU')).toEqual(`SKU-${random}`);
    expect(await ui.editProductPage.GetInputValueByLable('Price')).toEqual('200');
    expect(await ui.editProductPage.GetInputValueByLable('Weight')).toEqual('0.1');
    expect(await ui.editProductPage.GetInputValueByLable('Quantity')).toEqual('1');
    expect(await ui.editProductPage.GetInputValueByLable('Url key')).toEqual(`giay-nike-${random}`);
    expect(await ui.editProductPage.GetInputValueByLable('Meta title')).toEqual('Meta title');
    expect(await ui.editProductPage.GetInputValueByLable('Meta keywords')).toEqual('Meta keywords');
    expect(await ui.editProductPage.GetInputValueByLable('Meta description')).toEqual('Meta description');
    //verify radio -> check ischecked / hoac get class
    await ui.editProductPage.deleteProductByApi();
});

adminTest('Verify create product failed by server error', async ({ ui }) => {
    await ui.dashboardPage.selectMenuByLabel('New Product');
    await ui.newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Nike - ${random}`; //khi su dung > 3 lan thi moi dat ten bien
    await ui.newProductPage.inputTextByLable('Name', productName);
    await ui.newProductPage.inputTextByLable('SKU', `SKU-${random}`);
    await ui.newProductPage.inputTextByLable('Price', '200');
    await ui.newProductPage.inputTextByLable('Weight', '0.1');
    await ui.newProductPage.inputTextByLable('Quantity', '1');
    await ui.newProductPage.inputTextByLable('Url key', `giay-nike-${random}`);
    await ui.newProductPage.inputTextByLable('Meta title', 'Meta title');
    await ui.newProductPage.inputTextByLable('Meta keywords', 'Meta keywords');
    await ui.newProductPage.inputTextByLable('Meta description', 'Meta description');
    await ui.newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await ui.newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await ui.newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await ui.newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await ui.newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await ui.newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await ui.newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await ui.newProductPage.selectCategoryByLabel('Men');
    await ui.newProductPage.uploadFileByLabel('Media', 'data/img/nike_white_black.webp');


    ui.page.route('**/api/products', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            json: {
                error: {
                    status: 500,
                    message: "Detailed error message describing what went wrong"
                }
            }
        })

    })

    await ui.newProductPage.clickButtonByLabel('Save');
    await ui.newProductPage.verifyNotificationMessage('Detailed error message describing what went wrong');
});