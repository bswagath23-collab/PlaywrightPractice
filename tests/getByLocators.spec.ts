import test from "@playwright/test"

//getByLable
test("getByLable example",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login")
    await page.getByLabel("Email").fill("swagath");
    page.close()
})

// getByPlaceHolder
test("getByPlaceHolder example",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login")
    await page.getByPlaceholder("Search store").fill("mobile");
    //page.close()
})

//getByText
test("getByText example",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    console.log(await page.getByText("New Customer").textContent())  ;
})

//getByAltText
test("getByAltText example",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByAltText("nopCommerce demo store").click();
})


//getByRole
test("getByRole example ",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByRole("button",{name:'Search'}).click();
})

//getByTestId
test("getByTestID example",async({page})=>{
    await page.goto("https://www.saucedemo.com");
    //await page.locator("input#password").fill("hello")
    await page.getByTestId("password").fill("swagart")
})
