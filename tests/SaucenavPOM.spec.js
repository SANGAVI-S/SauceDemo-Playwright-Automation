import{test} from '@playwright/test'
import { SauceLogin } from '../page/SauceLogin'
import { SauceNavigationPage } from '../page/SauceNavigationPage'
import { SauceCartPage } from '../page/SauceCartPage'
import { SauceCheckoutPage } from '../page/SauceCheckout'

test("verify the navigation page",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycart()
    const Checkoutpage=new SauceCheckoutPage(page)
    await Checkoutpage.gotoCheckoutStepOne()
   await Checkoutpage.checkoutwithallfields()
  await Checkoutpage.verifyCheckoutOverviewPage()
  await Checkoutpage.verifycheckoutcompletepage()
  const sauceNavigationPage = new SauceNavigationPage(page)
    await sauceNavigationPage.verifyBacktoProducts()
    await sauceNavigationPage.verifyLogout()
})

test("verify the navigation page menu bar all items",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycart()
    const NavigationPage=new SauceNavigationPage(page)
    await NavigationPage.verifyAllInventoryItems()
})


test("verify the navigation page menu bar resetapp state",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycart()
    const NavigationPage=new SauceNavigationPage(page)
    await NavigationPage.verifyAllInventoryItems()
    await NavigationPage.verifyResetAppState()
})





test("verify burger menu opens and closes",async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const NavigationPage=new SauceNavigationPage(page)
    await NavigationPage.verifymenuBar()

})





