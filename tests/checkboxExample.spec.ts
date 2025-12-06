import {expect,test} from "@playwright/test"

test("checkbox  example",async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium");
   await page.locator(".Automation").check();
    await expect(page.locator(".Automation")).toBeChecked()
    
})