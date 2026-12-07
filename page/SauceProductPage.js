import { expect } from '@playwright/test'
export class SauceProductPage {


    constructor(page) {
        this.page=page;
        this.title=this.page.locator('.title');
        this.inventoryItem=this.page.locator('.inventory_item');
        this.cartlink=this.page.locator('.shopping_cart_link');
        this.addToCartButton=this.page.locator('.btn_inventory');
        this.removeButton=this.page.locator('.btn_secondary');
        this.sortoption=this.page.locator('.product_sort_container');
        this.inventoryItems=this.page.locator("[data-test='inventory-item']");
        this.productNames=this.page.locator("[data-test='inventory-item-name']");
        this.productPrices=this.page.locator("[data-test='inventory-item-price']");
        this.productImage=this.page.locator(".inventory_item_img img");
        this.productDescription=this.page.locator("[data-test='inventory-item-desc']");
        this.product=this.page.locator("[data-test='item-sauce-labs-bolt-t-shirt-img']");
        this.productDetailName = this.page.locator('.inventory_details_name');
        this.productDetailPrice = this.page.locator('.inventory_details_price');
        this.addToCartButton = this.page.locator('.btn_inventory');
        this.productLink = this.page.locator("#item_1_title_link")
        
    }

    async getProductPageTitle() {
         await expect(this.title).toHaveText("Products")
    }
    async getProductCount() {
       await expect(this.inventoryItem).toHaveCount(6)
    }
    
    async clickOnCartLink() {
        await this.cartlink.click();
    }

    async sortDropdownza(){
        console.log("Sorting the products in Z-A order")
          await this.sortoption.selectOption('za')
         const productNames=await this.productNames.allTextContents()
         const sortedNames=[...productNames].sort((a, b) => b.localeCompare(a));
         expect(productNames).toEqual(sortedNames)

    }

    
    async sortDropdownaz(){
        console.log("Sorting the products in A-Z order")
          await this.sortoption.selectOption('az')
         const productNames=await this.productNames.allTextContents()
         const sortedNames=[...productNames].sort((a, b) => a.localeCompare(b));
         expect(productNames).toEqual(sortedNames)

    }
 async sortDropdownlohi(){
    await this.sortoption.selectOption('lohi')

    const Prices=await this.productPrices.allTextContents()
   const NumberPrices=Prices.map(price=>Number(price.replace('$',''))) 
   const sortedPrices=[...NumberPrices].sort((a,b)=>a-b)
    expect(NumberPrices).toEqual(sortedPrices)
    
 }
 async sortDropdownhilo(){
    await this.sortoption.selectOption('hilo')
    const Prices=await this.productPrices.allTextContents()
    const NumberPrices=Prices.map(price=>Number(price.replace('$',''))) 
    const sortedPrices=[...NumberPrices].sort((a,b)=>b-a)
    expect(NumberPrices).toEqual(sortedPrices)

 }

 async productDetailsPage(){
    await expect(this.inventoryItems).toHaveCount(6)
    await expect(this.productNames).toHaveCount(6)
    await expect(this.productPrices).toHaveCount(6)
    await expect(this.productImage).toHaveCount(6)

 }

 async verifyproduct(){
  await expect(this.productDetailName).toHaveText("Sauce Labs Bolt T-Shirt");

    await expect(this.productDescription).toHaveText("Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.")
    await expect(this.productDetailPrice).toHaveText("$15.99")
    await expect(this.product).toBeVisible()
    
 }

async addAllProductsToCart(){

    await expect(this.inventoryItems).toHaveCount(6)

    const products = await this.addToCartButton.count()

    for(let i = 0; i < products; i++){
        await this.addToCartButton.nth(i).click()
    }

    await expect(this.page.locator('.shopping_cart_badge'))
        .toHaveText('6')
}


}






