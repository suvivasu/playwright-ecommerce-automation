import { expect } from "@playwright/test";
export class LoginPage {

    constructor(page) {
        this.page = page;
    }

    async login(username, password) {
        await this.page.goto('https://www.saucedemo.com/');
        await this.page.locator('[data-test="username"]').fill(username);
        await this.page.locator('[data-test="password"]').fill(password);
        await this.page.locator('[data-test="login-button"]').click();
    }

    async verifyLoginError(message) {
        await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
    }

    async verifyLoginErrorMessage(message) {
        await expect(this.page.locator('div').filter({ hasText: new RegExp(`^${message}$`) })).toBeVisible();
    }

    async verifyLoginPage() {
        await expect(this.page).toHaveTitle(/Swag Labs/);
        await expect(this.page.locator('[data-test="login-button"]')).toBeVisible();
    }

    async verifySuccessfulLogin() {
        await expect(this.page).toHaveURL(/inventory.html/);
    }

    async openLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }
}
