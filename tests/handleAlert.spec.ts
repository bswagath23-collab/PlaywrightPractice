import {expect,test} from "@playwright/test"

test("Handle Javascript alert example",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   
   await page.getByRole("button",{name:'Click for JS Alert'}).click()

   page.on("dialog",dialog=>{
    expect(dialog.type()).toEqual("alert");
    expect(dialog.message()).toEqual("I am a JS Alert")
    dialog.accept()
  })
})

test("Handle Javascript Confirm example",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   
   await page.getByRole("button",{name:'Click for JS Confirm'}).click()

   page.on("dialog",dialog=>{
    expect(dialog.type()).toEqual("alert");
    expect(dialog.message()).toEqual("I am a JS Confirm")
   // dialog.accept()
    dialog.dismiss()
  })
})

test("Handle Javascript Prompt example",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   

   page.on("dialog",dialog=>{
    expect(dialog.type()).toEqual("alert");
    expect(dialog.message()).toEqual("I am a JS prompt")
   dialog.accept('hello')
  
    //dialog.dismiss()
  })
  await page.getByRole("button",{name:'Click for JS Prompt'}).click()

})