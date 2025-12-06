import { test } from "../../fixtures/HooksPOM";


test("fixture executing 1",async({loginPage})=>{
console.log("execution 1")
})

test("fixture executing 2 ",async({page,loginPage})=>{
    console.log("execution 2")
    })