import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/login-page';
import { ADMIN_PASSWORD, ADMIN_USERNAME, LOGIN_URL } from '../../src/utils/constants-utils';
import { UiManager } from '../../src/pages/ui-manager';

test('verify login succesfull', async ({ page }) => {
    let ui: UiManager;
    ui = new UiManager(page);
    await page.goto(LOGIN_URL);
    //1. Validate page is displayed
    await expect (page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await ui.loginPage.inputTextByLable('Email', ADMIN_USERNAME);
    //3. Input password
    await ui.loginPage.inputTextByLable('Password', ADMIN_PASSWORD);
    //4. Click sign in
    await ui.loginPage.clickButtonByLabel('SIGN IN');
    //5. verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();  
});

