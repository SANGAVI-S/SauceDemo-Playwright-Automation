import{test,expect} from '@playwright/test'
export class SauceCartPage {
    constructor(page){
        this.page=page;
        this.cartlink=this.page.locator("[data-test='shopping-cart-link']")
        this.cartitem=this.page.locator(".cart_item")
        this.cartitemname=this.page.locator(".inventory_item_name")
        this.addtocartbtn1=this.page.locator("#add-to-cart-sauce-labs-backpack")
        this.addtocartbtn2=this.page.locator("#add-to-cart-sauce-labs-bike-light")
     
    }


    async verifycart(){
     await this.addtocartbtn1.click()
    await expect(this.cartlink).toHaveText('1')
    await this.cartlink.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(this.cartitem).toHaveCount(1)
    await expect(this.cartitemname).toHaveText("Sauce Labs Backpack")
    }

    
    async verifycartmultiple1(){
    await this.addtocartbtn1.click()
    await this.addtocartbtn2.click()
    await expect(this.cartlink).toHaveText('2')
    await this.cartlink.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(this.cartitem).toHaveCount(2)
    await expect(this.cartitemname).toContainText([
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light"
])
    }

    async verifycartmultiple2(){
         const products= ["#add-to-cart-sauce-labs-backpack",
                    "#add-to-cart-sauce-labs-bike-light"]
    for(const product of products){
        await this.page.locator(product).click()
    }
    await expect(this.cartlink).toHaveText('2')
    await this.cartlink.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(this.cartitem).toHaveCount(2)
 await expect(this.cartitemname).toContainText([
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light"
])
    }

    async verifycartmultiple3(){
        const products = [
            "sauce-labs-backpack",
            "sauce-labs-bike-light"
        ]
        
        for (const product of products) {
            await this.page.locator(`#add-to-cart-${product}`).click()
        }
        await expect(this.cartlink).toHaveText('2')
    await this.page.locator("[data-test='shopping-cart-link']").click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    await expect(this.cartitem).toHaveCount(2)
    await expect(this.cartitemname).toContainText([
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light"
])

    }

    async removeitemfromcart(){
        await this.addtocartbtn1.click()
    await this.page.locator('.shopping_cart_link').click()
    await expect(this.page.locator('.cart_item')).toHaveCount(1)
    await this.page.locator('#remove-sauce-labs-backpack').click()
    await expect(this.page.locator('.cart_item')).toHaveCount(0)
    await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0)

    }

    async removeitemfrominventorypage(){
  await this.addtocartbtn1.click()
    await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(1)
    await this.page.locator('#remove-sauce-labs-backpack').click()
    await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0)
    await expect(this.page.locator('#add-to-cart-sauce-labs-backpack')).toBeVisible()
    await expect(this.page.locator('#add-to-cart-sauce-labs-backpack')).toHaveText('Add to cart')

    }

    
async verifyAllProductsAddedToCart(){

    await expect(this.cartitem).toHaveCount(6)

    await expect(
        this.page.locator('.shopping_cart_badge')
    ).toHaveText('6')
}
}
