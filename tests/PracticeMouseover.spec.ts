import {expect, test} from "@playwright/test";

test("validate mouse over ",async({page})=>{

     await page.goto("https://demo.opencart.com/");
    // await page.getByRole("link",{name:"Components",exact:true}).hover();
          await page.getByRole("link",{name:"Components",exact:true}).hover({force:true});

     await page.getByRole("link",{name:"Show All Components",exact:true}).click();
     const locator=await page.getByText("Components");
    expect(locator).toBeVisible();


})