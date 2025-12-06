import test from "@playwright/test"

test("locators testing ",async({page})=>{
 await page.goto("https://www.saucedemo.com")
 await page.locator("//input[@name='user-name']").fill("standard_user");
 
 await page.locator("input#password").fill("secret_sauce");
 await page.locator("input.submit-button").click()
 await page.locator("text='Sauce Labs Backpack'").click()
 await page.locator("id=add-to-cart").click()
})


test("practice of locators method with  options",async({page})=>{
    await page.goto("https://www.saucedemo.com")
    await page.locator(".form_group",{ has : page.locator("input#user-name")}).click();
    await page.locator(".form_group",{ has : page.locator("input#user-name")}).pressSequentially("standard_user")

   await page.locator(".form_group",{ hasNot:page.locator("input#user-name")}).click();
   await page.locator(".form_group",{ hasNot : page.locator("input#user-name")}).pressSequentially("secret_sauce")
   await page.locator("#login-button").click()
   
   //await page.locator("//a",{hasText:"Sauce Labs Backpack"}).click()

   await page.locator(".inventory_item_name",{hasNotText: /Sauce.*/}).click()

    })
