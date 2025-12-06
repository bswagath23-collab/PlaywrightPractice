import test from "@playwright/test";
//when you want to put single tag
test("test case1 execution ",{tag:"@UI"},()=>{
    console.log("Executing 1")
})


//when you want to put multiple tag
//npx playwright test --grep="@UI|@Sanity"  
test("test case2 execution UI",{tag:["@UI","@Sanity"]},()=>{
    console.log("Executing 2")
})


test("test case3 execution",()=>{
    console.log("Executing 3")
})


test("test case4 execution",()=>{
    console.log("Executing 4")
})

//if you want to config globally then add the below changes into playwright.config.ts inside defaultConfig
// grep:/UI/