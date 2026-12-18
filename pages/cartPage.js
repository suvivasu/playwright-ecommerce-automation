import { expect } from "@playwright/test";

export class CartPage {
    constructor(page) {
        this.page = page;
    }

    async verifyCartProduct() {
        await expect(this.page.locator('.cart_item')).toHaveCount(1);
    }

    async proceedToCheckout() {
        await this.page.locator('[data-test="checkout"]').click();
    }

    async removeProductFromCart() {
        await this.page.locator('.cart_item button').click();
    }

    async verifyCartEmpty() {
        await expect(this.page.locator('.cart_item')).toHaveCount(0);
    }
}