import { Locator, Page } from "@playwright/test";

export class HomePage{
    readonly page:Page;
    readonly backPackAddButton:Locator;
    readonly backPackRemoveButton:Locator;
    readonly cartButton:Locator;
    readonly homePageheader:Locator;

constructor(page:Page){

    this.page=page;
    this.backPackAddButton=page.locator("#add-to-cart-sauce-labs-backpack")
    this.backPackRemoveButton=page.locator("remove-sauce-labs-backpack");
    this.cartButton=page.locator(".shopping_cart_badge");
    this.homePageheader=page.locator(".app_logo");

}

async backPackAdd(){
   await this.backPackAddButton.click();
}
async gotoCart(){
    await this.cartButton.click();
}
}