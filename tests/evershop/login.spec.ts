import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/login-page';
import { ADMIN_PASSWORD, ADMIN_USERNAME, LOGIN_URL } from '../../src/utils/constants-utils';

test('verify login succesfull', async ({ page }) => {
    let loginPage = new LoginPage(page);
    await page.goto(LOGIN_URL);
    //1. Validate page is displayed
    await expect (page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await loginPage.inputTextByLable('Email', ADMIN_USERNAME);
    //3. Input password
    await loginPage.inputTextByLable('Password', ADMIN_PASSWORD);
    //4. Click sign in
    await loginPage.clickButtonByLabel('SIGN IN');
    //5. verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();  
});

