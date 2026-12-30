import { expect, Page } from '@playwright/test';
import { CommonPage } from './common-page';
import { ADMIN_PASSWORD, ADMIN_USERNAME } from '../utils/constants-utils';
import * as allure from "allure-js-commons";

export class LoginPage extends CommonPage{
    constructor(page: Page){
        super(page);
    }

    async onPage() {
        await allure.step(`Verify user is on Login page`, async () => {
            await expect (this.page.locator('.admin-login-form')).toBeVisible();
        })
    }

    async login() {
        await allure.step(`Verify user is on Login page`, async () => {
            await this.inputTextByLable('Email', ADMIN_USERNAME);
            await this.inputTextByLable('Password', ADMIN_PASSWORD);
            await this.clickButtonByLabel('SIGN IN');
        })        
    }
}