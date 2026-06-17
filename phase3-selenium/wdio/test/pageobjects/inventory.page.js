class InventoryPage {

    get inventoryList()     { return $(".inventory_list"); }
    get inventoryItems()    { return $$(".inventory_item"); }
    get cartBadge()         { return $(".shopping_cart_badge"); }
    get sortDropdown()      { return $(".product_sort_container"); }
    get addToCartButtons()  { return $$(".btn_inventory"); }
    get itemNames()         { return $$(".inventory_item_price"); }
    get itemPrices()        { return $$(".inventory_item_price"); }

    async waitForPageLoad() {
        await this.inventoryList.waitForDisplayed();
    }

    async getItemCount() {
        const items = await this.inventoryItems;
        return items.length;
    }

    async addFirstItemToCart() {
        const buttons = await this.addToCartButtons;
        await buttons[0].click();
    }

    async getCartCount() {
        return this.cartBadge.getText();
    }

    async sortBy(value) {
        await this.sortDropdown.selectByAttribute("value", value);
    }

    async getAllPrices() {
        const priceElements = await $$(".inventory_item_price");
        const prices = [];
        for (const el of priceElements) {
            const text = await el.getText();
            prices.push(parseFloat(text.replace("$", "")));
        }
        return prices;
    }
}

export default new InventoryPage();