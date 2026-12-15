import { test, expect, Page } from '@playwright/test';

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

async function clickButtonByLabel(label: string, page: Page) {
    await page.getByRole('button', {name: label}).click();
}

async function inputTextByLable(label: string, input: string, page: Page) {
    let xpath = `//label[normalize-space()='${label}']//following::*[self::input or self::textarea][1]`;
    let inputLocator = page.locator(xpath);
    await inputLocator.click();
    await inputLocator.clear();
    await inputLocator.fill(input);
}