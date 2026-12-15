import { test, expect, Page } from '@playwright/test';
import { inputTextByLable } from '../../src/common';
import { clickButtonByLabel } from '../../src/common';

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
});

