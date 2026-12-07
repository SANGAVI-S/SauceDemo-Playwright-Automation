import {test} from '@playwright/test'
import { SauceLogin } from '../page/SauceLogin'
import { SauceCheckoutPage } from '../page/SauceCheckout'
import { SauceCartPage } from '../page/SauceCartPage'

test("Verify navigation to checkout information page",async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
    const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()

})

test("checkout product with empty fields",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
    const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
    await checkoutPage.checkoutwithemptyfields()  

})
 test("checkout product with first name only",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
    const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
    await checkoutPage.checkoutwithfirstnameonly()
})

test("checkout with only postal code",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart() 
    const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
    await checkoutPage.checkoutwithonlypostalcode()
})

test("checkout with only last name",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart() 
    const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
    await checkoutPage.checkoutwithonlylastname()
})


test("checkout product with name and last name fields",async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
     const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
   await checkoutPage.checkoutwithnameandlastname()
})


test("checkout product with all fields",async({page})=>{
     const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
     const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
     const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
    await checkoutPage.checkoutwithallfields()

})


test("verify the overview page",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
     const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
     const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
   await checkoutPage.checkoutwithallfields()
   await checkoutPage.verifyCheckoutOverviewPage()
})

//verify cancel button in overview page

test("verify cancel button in overview page",async({page})=>{
 const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
     const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
   await checkoutPage.checkoutwithallfields()
   await checkoutPage.verifyCheckoutOverviewPage()
   await checkoutPage.verifycancelbtn()
 

})
//Verify full order flow with checkout complete page
test("Verify full order flow with checkout complete page",async({page})=>{
     const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const cartPage=new SauceCartPage(page)
    await cartPage.verifycart()
     const checkoutPage=new SauceCheckoutPage(page)
    await checkoutPage.gotoCheckoutStepOne()
   await checkoutPage.checkoutwithallfields()
   await checkoutPage.verifyCheckoutOverviewPage()
   await checkoutPage.verifycheckoutcompletepage()
  
    

})