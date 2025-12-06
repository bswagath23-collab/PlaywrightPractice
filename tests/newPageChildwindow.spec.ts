import {expect,test} from "@playwright/test"

test("Handle Newpage  ",async({context})=>{
const contex =await context.newPage();
await contex.goto("https://testpages.eviltester.com/styled/windows-test.html")
await expect(contex).toHaveTitle("Windows Example Test")
const newpage=context.waitForEvent("page");
await contex.getByText("Basic Ajax in new page").click()
 const newpage1=await newpage;
 await expect(newpage1).toHaveTitle("Test Page For Basic Ajax Example")

})
