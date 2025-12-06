import {test,expect} from "@playwright/test"

test("Assertion examples",async({page})=>{

    await page.goto("https://www.saucedemo.com/");
await expect(page.locator("input#password")).toHaveCount(1)
await expect(page.locator("input#password")).toBeEnabled()


//await expect(locator).toBeVisible() - To check if an element is visible or not.

//await expect(locator).toBeHidden() - To check Element is hidden or not.

//await expect(locator).toHaveText(‘text’) - To check Element have specified text or not.

//await expect(locator).toHaveAttribute(‘attribute’, ‘AttributeValue’) - To check if the element have specified value of attribute

//await expect(locator).toHaveId(‘IdValue’) - To check if the element have specified value of id

//await expect(locator).toHaveClass(‘ClassValue’) - To check if the element have specified value of id

//await expect(page).toHaveURL(‘URLValue’) - To check if the page has specified URL or not

 //await expect(page).toHaveTitle(‘TitleValue’) -  To check if the page has specified Title or not

await expect.soft(page.locator("input#password")).toBeDisabled()
await expect(page).not.toHaveTitle("google")

 await expect(page).toHaveTitle("Swag Labs")






})