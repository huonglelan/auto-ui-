import { test, expect, Page } from '@playwright/test';
import { CommonPage } from '../../src/common-page';

test('verify login succesfull', async ({ page }) => {
    let commonPage = new CommonPage(page);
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
});

