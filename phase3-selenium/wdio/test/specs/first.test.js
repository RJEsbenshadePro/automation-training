describe("SauceDemo Login", () => {

    it("should have the correct page title", async () => {
        await browser.url("https://www.saucedemo.com");
        const title = await browser.getTitle();
        expect(title).toBe("Swag Labs");
    });

    it("should login successfully with valid credentials", async () => {
        await browser.url("https://www.saucedemo.com");
        await $("#user-name").setValue("standard_user");
        await $("#password").setValue("secret_sauce");
        await $("#login-button").click();
        expect(browser).toHaveUrl(expect.stringContaining("inventory"));
    });

    it("should show error with invalid credentials", async () => {
        await browser.url("https://www.saucedemo.com");
        await $("#user-name").setValue("wrong_user");
        await $("#password").setValue("wrong_pass");
        await $("#login-button").click();
        const error = await $("[data-test='error']");
        expect(error).toBeDisplayed();
    });

    it("should display 6 inventory items after login", async () => {
        await browser.url("https://www.saucedemo.com");
        await $("#user-name").setValue("standard_user");
        await $("#password").setValue("secret_sauce");
        await $("#login-button").click();
        const items = await $$(".inventory_item");
        expect(items).toHaveLength(6);
    });

});