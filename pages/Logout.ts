import { Page, Locator } from "@playwright/test";


export class Logout{

readonly page:Page;
readonly menuButton :Locator;
readonly logOutButton :Locator;

constructor(page:Page){
    this.page=page;
    this.menuButton=page.locator("#react-burger-menu-btn")
    this.logOutButton=page.locator(".bm-item menu-item")
}

async clickOnMenu(){
    await this.menuButton.click();
}

async clickonLogoutButton(){
    await this.logOutButton.click()
}
}