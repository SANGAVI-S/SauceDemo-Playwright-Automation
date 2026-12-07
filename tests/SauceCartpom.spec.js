import{test} from '@playwright/test'
import { SauceLogin } from '../page/SauceLogin'
     
import { SauceCartPage } from '../page/SauceCartPage'

test
("Add one product to cart",async({page})=>{
     const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    //await page.locator("#item_4_title_link").click()
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycart()
    console.log("test completed successfully")
})

test("Add multiple product to cart",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    //await page.locator("#item_4_title_link").click()
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycartmultiple1()
})


test("Add  multiple product to cart 2 approach",async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    //await page.locator("#item_4_title_link").click()
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycartmultiple2()
})

//reusable approch
test("Add one multiple product to cart 3 approach",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.verifycartmultiple3()
})

//remove item from cart
test('Remove item from the cart',async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.removeitemfromcart()
    
})

//remove item from cart from inventory page
test('Remove item from the cart from inventory page',async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const Cartpage=new SauceCartPage(page)
    await Cartpage.removeitemfrominventorypage()

    
})
