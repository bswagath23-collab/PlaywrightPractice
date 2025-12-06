import {expect} from "@playwright/test";
import {test} from "../../fixtures/POMFixture";
test("verification of cart",async({page,loginPage,cartPage,homePage})=>{

   await loginPage.openApplication();
    await loginPage.login("standard_user","secret_sauce")
    await expect(homePage.homePageheader).toHaveText("Swag Labs")
    await homePage.backPackAdd();
    await expect(homePage.cartButton).toHaveText("1")
    await homePage.gotoCart();
  //  await expect(cartPage.getCardItem()).toEqual("Sauce Labs Backpack") 
    await cartPage.clickOnRemoveButton();
    await cartPage.clickOnContinueShoppingLink()
    
})