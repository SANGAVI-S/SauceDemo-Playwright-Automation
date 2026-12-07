import{expect} from '@playwright/test'
export class SauceCheckoutPage {
    constructor(page){
        this.page=page;
        this.checkout=this.page.locator("[data-test='checkout']")
        this.firstname=this.page.locator('#first-name')
        this.lastname=this.page.locator('#last-name')
        this.postalcode=this.page.locator('#postal-code')
        this.continuebtn=this.page.locator('#continue')
        this.error=this.page.locator("[data-test='error']")
        this.finishbtn=this.page.locator("[data-test='finish']")
        this.checkouttitle=this.page.locator(".title")
        this.cartitem=this.page.locator(".cart_item")
        this.cartquantity=this.page.locator('.cart_quantity')
        this.shippinginfo=this.page.locator("[data-test='shipping-info-label']")
        this.paymentinfo=this.page.locator("[data-test='payment-info-label']")
        this.totalinfo=this.page.locator("[data-test='total-info-label']")
        this.inventoryitemname=this.page.locator('.inventory_item_name')
        this.inventoryitemprice=this.page.locator('.inventory_item_price')
        this.cancelbtn=this.page.locator("[data-test='cancel']")
        this.backtoproductsbtn=this.page.locator("[data-test='back-to-products']")
        this.completepageinfo=this.page.locator('.complete-text')
        this.itemtotal = this.page.locator('.summary_subtotal_label')
this.tax = this.page.locator('.summary_tax_label')
this.grandtotal = this.page.locator('.summary_total_label')
        

    }


    async gotoCheckoutStepOne(){
        await this.checkout.click()
          await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    await expect(this.checkouttitle).toHaveText("Checkout: Your Information")
    }

    async checkoutwithemptyfields(){
        await this.continuebtn.click()
        await expect(this.error).toHaveText('Error: First Name is required')
    }
 async checkoutwithfirstnameonly(){
        await this.firstname.fill('sangavi')
        await this.continuebtn.click()
        await expect(this.error).toHaveText('Error: Last Name is required')
    }
    async checkoutwithnameandlastname(){
        await this.firstname.fill('sangavi')
        await this.lastname.fill('sekar')
        await this.continuebtn.click()
        await expect(this.error).toHaveText('Error: Postal Code is required')
    }
    async checkoutwithonlypostalcode(){
        await this.postalcode.fill('600001')
        await this.continuebtn.click()
        await expect(this.error).toHaveText('Error: First Name is required')
    }

    async checkoutwithonlylastname(){
        await this.lastname.fill('sekar')
        await this.continuebtn.click()
        await expect(this.error).toHaveText('Error: First Name is required')
    }

    async checkoutwithallfields(){
        await this.firstname.fill('sangavi')
        await this.lastname.fill('sekar')
        await this.postalcode.fill('600001')
        await this.continuebtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
         await expect(this.checkouttitle).toHaveText('Checkout: Overview')
    }

    async verifyCheckoutOverviewPage(){
        await expect(this.inventoryitemname).toHaveText('Sauce Labs Backpack')
        await expect(this.inventoryitemprice).toHaveText('$29.99')
        await expect(this.cartitem).toHaveCount(1)
        await expect(this.cartquantity).toHaveText('1')
        await expect(this.shippinginfo).toBeVisible()
        await expect(this.paymentinfo).toBeVisible()
        await expect(this.totalinfo).toBeVisible()
        await expect(this.itemtotal).toHaveText('Item total: $29.99')
        await expect(this.tax).toHaveText('Tax: $2.40')
        await expect(this.grandtotal).toHaveText('Total: $32.39')
    }
    async verifycancelbtn(){
        await this.cancelbtn.click()
       await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    }
    async verifycheckoutcompletepage(){
        await this.finishbtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        await expect(this.checkouttitle).toHaveText('Checkout: Complete!')
       await expect(this.backtoproductsbtn).toBeVisible()
       await expect(this.completepageinfo).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!')
    
    }

}