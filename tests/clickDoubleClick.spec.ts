import test from "@playwright/test"

//Double click
test("Double click exmaple",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    await page.getByRole("button",{name:'Add Element'}).dblclick()
})


//right click example

test("Right click exmaple",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    await page.getByRole("button",{name:'Add Element'}).click({button:"right"})
})

//force as true
test("Force as true click exmaple",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    await page.getByRole("button",{name:'Add Element'}).click({force:true})
})

//dispatchEvent method 
//when some adds or some chat is displayed before clicking on the element then better to use force as true or dispatchEvent method
test("DispatchEvent as true click exmaple",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    await page.getByRole("button",{name:'Add Element'}).dispatchEvent("click")
})