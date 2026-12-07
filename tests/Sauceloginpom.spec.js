import{test,expect} from '@playwright/test'
import { SauceLogin } from '../page/SauceLogin'
//valid username and password
test('saucedemo login',async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'secret_sauce')
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page.locator('.title')).toHaveText('Products');
})
//invalid password

test('saucedemo login invalid password',async({page})=>{
    const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('standard_user', 'wrong')
    await expect(page.locator("[data-test='error']")).toHaveText('Epic sadface: Username and password do not match any user in this service');
})

//invalid username and valid password

test('saucedemo login invalid username',async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
    await SauceLoginpage.gotoLoginPage()
    await SauceLoginpage.login('wrong', 'secret_sauce')
    await expect(page.locator("[data-test='error']")).toHaveText('Epic sadface: Username and password do not match any user in this service');
})

//Empty credentials

test('saucedemo login empty credentials',async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
   await SauceLoginpage.gotoLoginPage()
   await SauceLoginpage.login('', '')
    await expect(page.locator("[data-test='error']")).toHaveText('Epic sadface: Username is required');
})

//locked out username

test('saucedemo login locked user',async({page})=>{
   const SauceLoginpage=new SauceLogin(page)
   await SauceLoginpage.gotoLoginPage()
   await SauceLoginpage.login('locked_out_user', 'secret_sauce')
    await expect(page.locator("[data-test='error']")).toHaveText('Epic sadface: Sorry, this user has been locked out.');
})
