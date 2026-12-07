exports.SauceLogin =
class SauceLogin {
    constructor(page) {
        this.page = page;
        this.usernameInput = this.page.locator("#user-name");
        this.passwordInput = this.page.locator("#password");
        this.loginButton = this.page.locator("#login-button");
    }

    async gotoLoginPage(){
    await this.page.goto("https://www.saucedemo.com/", {
        waitUntil: 'domcontentloaded'
    });

    await this.page.locator('#login-button').waitFor({
        state: 'visible'
    });
}

     async login(username,password){
    await this.usernameInput.fill(username)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
 }
}