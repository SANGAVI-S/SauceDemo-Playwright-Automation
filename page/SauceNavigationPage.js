import{expect} from '@playwright/test'

export class SauceNavigationPage {
    constructor(page) {
        this.page = page;
       this.title = this.page.locator('.title');
       this.inventoryItems = this.page.locator("[data-test='inventory-item']");
       this.burgerMenuButton = this.page.locator("#react-burger-menu-btn");
       this.burgerMenuWrap = this.page.locator(".bm-menu-wrap");
       this.burgerMenuCloseButton = this.page.locator("#react-burger-cross-btn");
       this.logoutLink = this.page.locator("#logout_sidebar_link");
       this.backtoproduct=this.page.locator("[data-test='back-to-products']")
       this.resetAppStateLink = this.page.locator("#reset_sidebar_link");
       this.allInventoryItems = this.page.locator('#inventory_sidebar_link');

    }

    

    async verifymenuBar(){
        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(this.title).toHaveText('Products')
    await expect(this.inventoryItems).toHaveCount(6)
    await this.burgerMenuButton.click()
    await expect(this.burgerMenuWrap).toBeVisible()
    await this.burgerMenuCloseButton.click()
    await expect(this.burgerMenuWrap).not.toBeVisible()
    }

    async verifyLogout() {
        await this.burgerMenuButton.click();
        await expect(this.logoutLink).toBeVisible();
        await this.logoutLink.click();
        await expect(this.page).toHaveURL("https://www.saucedemo.com/");
    }
    async verifyBacktoProducts() {
         await this.backtoproduct.click()
         await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
         await expect(this.title).toHaveText('Products')
         await expect(this.inventoryItems).toHaveCount(6)
    }

    async verifyResetAppState(){

    await this.burgerMenuButton.click()
    await this.resetAppStateLink.click()

    await expect(
        this.page.locator('.shopping_cart_badge')
    ).toHaveCount(0)

    await this.page.reload()

    await expect(
        this.page.locator('.btn_inventory')
    ).toHaveText([
        'Add to cart',
        'Add to cart',
        'Add to cart',
        'Add to cart',
        'Add to cart',
        'Add to cart'
    ])
}

async verifyAllInventoryItems() {
    await this.burgerMenuButton.click();
    await this.allInventoryItems.click();
    await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryItems).toHaveCount(6);

}
}