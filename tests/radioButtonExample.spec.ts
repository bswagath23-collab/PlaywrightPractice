import {expect,test} from "@playwright/test"

test("raid button example",async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium");
    const chec=await page.locator("#male");
    await chec.check()
    await expect(chec).toBeChecked()
})