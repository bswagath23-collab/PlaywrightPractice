import test from "@playwright/test"
test("fill method example",async ({page}) =>{
    await page.goto("https://ultimateqa.com/filling-out-forms/");
    await page.locator("#et_pb_contact_name_0").fill("swagatrh");
    await page.locator("#et_pb_contact_message_0").fill("fillling data")


    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_global_contenteditable");
  await page.locator('iframe[name="iframeResult"]').contentFrame().getByText('This is a paragraph. It is') .fill("updated")
})


//locator.presssequence
//when we wanted to enter like keyborad press then go with this method
test("press sequence example",async({page})=>{
     await page.goto("https://www.google.com/")

    // await page.locator("#APjFqb").pressSequentially("playwright")
    await page.locator("#APjFqb").pressSequentially("playwright",{delay:1000})
})


//locator.press
//when we wanted to press signle keystokes like example : backslash,enter,tab,arrow
test("press  example",async({page})=>{
    await page.goto("https://www.google.com/")

   // await page.locator("#APjFqb").pressSequentially("playwright")
   await page.locator("#APjFqb").pressSequentially("playwright",{delay:2000})
   await page.locator("#APjFqb").press("ArrowDown")//arrowDown theree times
   await page.locator("#APjFqb").press("Enter")

})