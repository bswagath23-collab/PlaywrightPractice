import {expect,test} from "@playwright/test"

test("Handle iframe with name ",async({page})=>{
await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml_form_target")

const fram=await page.frame("iframeResult");
 await fram.locator("#fname").fill("swagatb")

//await page.locator('iframe[name="iframeResult"]').contentFrame().getByRole('textbox', { name: 'First name:' })

})


test("Handle iframe with URL ",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    
    const fram=await page.frame({url:'https://www.w3schools.com/html/default.asp'});
     await fram?.locator('.tnb-button-light').click();
     await fram?.getByPlaceholder('Search...').fill("html")
    
    //await page.locator('iframe[name="iframeResult"]').contentFrame().getByRole('textbox', { name: 'First name:' })
    
    })

    test("Handle iframe with frameLocator ",async({page})=>{
        await page.goto("https://www.w3schools.com/html/html_iframe.asp")
        
        const fram=await page.frameLocator("[title='W3Schools HTML Tutorial']");
         await fram?.locator('.tnb-button-light').click();
         await fram?.getByPlaceholder('Search...').fill("html")
        
        //await page.locator('iframe[name="iframeResult"]').contentFrame().getByRole('textbox', { name: 'First name:' })
        
        })
