import test from "@playwright/test";
import { UiManager } from "../pages/ui-manager";
import { LOGIN_URL } from "../utils/constants-utils";

type AdminFixture = {
    ui: UiManager
}

export const adminTest = test.extend<AdminFixture>({
    ui: async ({page}, use) => {
        let ui: UiManager;
        ui = new UiManager(page);
        await page.goto(LOGIN_URL);
        await ui.loginPage.onPage();
        await ui.loginPage.login();
        await ui.dashboardPage.onPage();
        await use(ui);
    }
})