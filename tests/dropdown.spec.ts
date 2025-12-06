import {expect,test} from "@playwright/test"

test("Dropdown handle with value and visible text example",async({page})=>{
    await page.goto("https://artoftesting.com/samplesiteforselenium");
   await page.locator("#testingDropdown").selectOption("Performance Testing")
})



test("Dropdown handle with index a",async({page})=>{
    await page.goto("https://w3schools.com");
   await page.locator("#testingDropdown").selectOption({index:2})
})


test("Dropdown handle with label" ,async({page})=>{
    await page.goto("https://w3schools.com");
   await page.locator("#testingDropdown").selectOption({label:"automation testing"})
})