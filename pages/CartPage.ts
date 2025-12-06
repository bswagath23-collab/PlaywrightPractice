import {Locator, Page} from "@playwright/test"


export class CartPage{
    readonly page:Page;
    readonly backPackItem:Locator;
    readonly removeButton:Locator;
    readonly continueShoppingLink:Locator;

constructor(page:Page){
this.page=page;
this.backPackItem=page.getByText("Sauce Labs Backpack");
this.removeButton=page.locator("#remove-sauce-labs-backpack");
this.continueShoppingLink=page.locator("#continue-shopping");
}

async clickOnRemoveButton(){
   await this.removeButton.click();
}
async clickOnContinueShoppingLink(){
    await this.continueShoppingLink.click();
}

async getCardItem(){
    await this.backPackItem.textContent();
}
}