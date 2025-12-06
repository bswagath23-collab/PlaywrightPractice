import {test,expect} from "@playwright/test"


test.beforeEach(async()=>{
    console.log("execute before each1")
})

test.beforeEach(async()=>{
    console.log("execute before each2")
})

test.beforeEach(async()=>{
    console.log("execute before eac3")
})
test.beforeAll(async()=>{
    console.log("execute before all")
})


test("Execution 3====",async({page})=>{
    console.log("execute1")
})
test("Execution 4====",async({page})=>{
    console.log("execute1")
})
// test.afterEach(()=>{
//     console.log("execute after each")
// })
test.afterAll(async()=>{
    console.log("after all ")
})

test.describe("group of testcases",async()=>{
    // test.beforeAll(async()=>{
    //     console.log("before each inside descripbe")
    // })

    test("Execution 1====",async({page})=>{
        console.log("execute1")
    })
    test("Execution 2====",async({page})=>{
        console.log("execute1")
    })
    // test.afterAll(async()=>{
    //     console.log("after each inside descripbe")
    // })
})