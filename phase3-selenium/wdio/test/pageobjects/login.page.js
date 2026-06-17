class LoginPage {

    // Locators defined as getters
    get usernameField()     { return $("#user-name"); }
    get passwordField()     { return $("#password"); }
    get loginButton()       { return $("#login-button"); }
    get errorMessage()      { return $("[data-test='error']"); }

    async navigate() {
        await browser.url("https://www.saucedemo.com");
    }

    async login(username, password) {
        await (await this.usernameField).setValue(username);
        await (await this.passwordField).setValue(password);
        await (await this.loginButton).click();
    }   

    async getErrorMessage() {
        const el = await this.errorMessage;
        await el.waitForDisplayed();
        return el.getText();
    }
}

export default new LoginPage();