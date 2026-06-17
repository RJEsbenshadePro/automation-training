import LoginPage from "../pageobjects/login.page.js";
import InventoryPage from "../pageobjects/inventory.page.js";

describe("SauceDemo POM Tests", () => {

    beforeEach(async () => {
        await LoginPage.navigate();
    });

    describe("Login Tests", () => {

        it("should login successfully", async () => {
            await LoginPage.login("standard_user", "secret_sauce");
            await InventoryPage.waitForPageLoad();
            expect(await browser.getUrl()).toContain("inventory");
        });

        it("should show error for locked out user", async () => {
            await LoginPage.login("locked_out_user", "secret_sauce");
            const error = await LoginPage.getErrorMessage();
            expect(error).toContain("locked out");
        });

        it("should show error for empty username", async () => {
            await LoginPage.login("", "secret_sauce");
            const error = await LoginPage.getErrorMessage();
            expect(error).toContain("Username is required");
        });

    });

    describe("Inventory Tests", () => {

        beforeEach(async () => {
            await LoginPage.login("standard_user", "secret_sauce");
            await InventoryPage.waitForPageLoad();
        });

        it("should display 6 products", async () => {
            const count = await InventoryPage.getItemCount();
            expect(count).toBe(6);
        });

        it("should add item to cart", async () => {
            await InventoryPage.addFirstItemToCart();
            const count = await InventoryPage.getCartCount();
            expect(count).toBe("1");
        });

        it("should sort products low to high", async () => {
            await InventoryPage.sortBy("lohi");
            const prices = await InventoryPage.getAllPrices();
            expect(prices).toEqual([...prices].sort((a, b) => a - b));
        });

    });

});