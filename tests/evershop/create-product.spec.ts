import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel, inputTextByLable, selectCategoryByLabel, selectDropdownOptionByLabel, selectMenuByLabel, selectRadioOptionByLabel, uploadFileByLabel, verifyNotificationMessage } from '../../src/common';

test('verify login succesfull', async ({ page }) => {
    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect (page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await inputTextByLable('Email', 'test@gmail.com', page);
    //3. Input password
    await inputTextByLable('Password', '1234567890', page);
    //4. Click sign in
    await clickButtonByLabel('SIGN IN', page);
    //5. verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible(); 
    //6. Select menu "New Product"
    await selectMenuByLabel('New Product', page);
    //7. Verify it's on page New Product
    await expect(page.getByText('Create a new product')).toBeVisible();
    //8. Input values
    await inputTextByLable('Name', 'Nike', page);
    await inputTextByLable('SKU', 'SKU-1234567890', page);
    await inputTextByLable('Price', '200', page);
    await inputTextByLable('Weight', '0.1', page);
    await inputTextByLable('Quantity', '1', page);
    await inputTextByLable('Url key', 'giay-nike', page);
    await inputTextByLable('Meta title', 'Meta title', page);
    await inputTextByLable('Meta keywords', 'Meta keywords', page);
    await inputTextByLable('Meta description', 'Meta description', page);
    await selectRadioOptionByLabel('Status', 'Disabled', page);
    await selectRadioOptionByLabel('Visibility', 'Not visible', page);
    await selectRadioOptionByLabel('Manage stock?', 'No', page);
    await selectRadioOptionByLabel('Stock availability', 'No', page);
    await selectDropdownOptionByLabel('Tax class', 'Taxable Goods', page);
    await selectDropdownOptionByLabel('Color', 'Black', page);
    await selectDropdownOptionByLabel('Size', 'XL', page);
    await selectCategoryByLabel('Men', page);
    await uploadFileByLabel('Media', 'data/img/nike_white_black.webp', page);
    await clickButtonByLabel('Save', page);
    await verifyNotificationMessage('Product saved successfully!', page);
    await page.waitForTimeout(3000);
});