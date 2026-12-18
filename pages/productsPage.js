
import { expect } from '@playwright/test';

export class ProductsPage {

    constructor(page) {
        this.page = page;
    }

    async sortProducts(option) {
        await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
    }

    async addFirstProductToCart() {
        await this.page.locator('.inventory_item').first().locator('.btn_inventory').click();
    }

    async removeFirstProductFromCart() {
        await this.page.locator('.inventory_item').first().locator('.btn_inventory').click();
    }

    async verifyProductsPage() {
        await expect(this.page.locator('.title')).toHaveText('Products');
    }

    async goToCart() {
        await this.page.locator('.shopping_cart_link').click();
    }

    async verifyProductVisible() {
        await expect(this.page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    }

    async verifyFirstProductName(name) {
        await expect(this.page.locator('.inventory_item_name').first()).toHaveText(name);
    }

    async verifyFirstProductPrice(price) {
        await expect(this.page.locator('.inventory_item_price').first()).toHaveText(price);
    }

    async verifyAllProductsCount(count) {
        await expect(this.page.locator('.inventory_item')).toHaveCount(count);
    }

    async verifyProductNames(expectedProducts) {
        const actualProducts = await this.page.locator('.inventory_item_name').allTextContents();
        expect(actualProducts).toEqual(expectedProducts);
    }

    async verifyCartBadge(count) {
        await expect(this.page.locator('.shopping_cart_badge')).toHaveText(String(count));
    }

    async verifyCartBadgeRemoved() {
        await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0);
    }


}
