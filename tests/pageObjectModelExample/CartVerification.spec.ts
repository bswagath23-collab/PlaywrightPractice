import {test,expect} from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { HomePage } from "../../pages/HomePage";
import {CartPage} from "../../pages/CartPage";
test("verification of cart",async({page})=>{

    const loginNamePage=new LoginPage(page);
    const homePage=new HomePage(page);
    const cartPage=new CartPage(page);
   await loginNamePage.openApplication();
    await loginNamePage.login("standard_user","secret_sauce")
    await expect(homePage.homePageheader).toHaveText("Swag Labs")
    await homePage.backPackAdd();
    await expect(homePage.cartButton).toHaveText("1")
    await homePage.gotoCart();
  //  await expect(cartPage.getCardItem()).toEqual("Sauce Labs Backpack") 
    await cartPage.clickOnRemoveButton();
    await cartPage.clickOnContinueShoppingLink()
})