import{test,expect} from '@playwright/test'
import { SauceLogin } from '../page/SauceLogin'
import { SauceProductPage } from '../page/SauceProductPage'
import { SauceCartPage } from '../page/SauceCartPage'
//Verify product count
test('Product Page',async({page})=>{

    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
    await ProductPage.getProductPageTitle()
    await ProductPage.getProductCount()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})

//Verify product image,price,names
test('Product Page price and names',async({page})=>{
 const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
     const ProductPage=new SauceProductPage(page)
    await ProductPage.productDetailsPage()
   // console.log(await page.locator(".inventory_item_img").count())

//console.log(await page.locator(".inventory_item_img img").count())

})

//verify product sorting a-z

test("verify the product sorting a-z",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
    await ProductPage.sortDropdownaz()

})



//verify product sorting z-a

test("verify the product sorting z-a",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
   await ProductPage.sortDropdownza()
})


//verify product sorting low to high price

test("verify the product sorting low to high price",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
    await ProductPage.sortDropdownlohi()
})


//verify product sorting high  to low price

test("verify the product sorting high  to low price",async({page})=>{
      const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
    await ProductPage.sortDropdownhilo()
});



//verify product page

test("verify the product page",async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    const ProductPage=new SauceProductPage(page)
    await ProductPage.productLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=1")
   await ProductPage.verifyproduct()
    })


    test("verify add all products to cart",async({page})=>{

    const SauceLoginpage = new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')

    const ProductPage = new SauceProductPage(page)
    await ProductPage.addAllProductsToCart()

    const Cartpage = new SauceCartPage(page)

    await ProductPage.clickOnCartLink()  

    await Cartpage.verifyAllProductsAddedToCart()
})