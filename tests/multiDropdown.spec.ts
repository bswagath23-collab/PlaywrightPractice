import {expect,test} from "@playwright/test"

test("MultiDropdown selection example",async({page})=>{
    await page.goto("https://demoqa.com/select-menu");
   //await page.locator("#cars").selectOption("Opel")

   await page.locator("#cars").selectOption(["Opel","Volvo","Audi"])
})

