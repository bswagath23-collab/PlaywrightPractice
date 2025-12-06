import {test} from "@playwright/test";

test.describe("Group of test cses", async()=>{
    test("sample test execution1",()=>{
        console.log("hello playwright");
    })
    
    test("sample test execution2",()=>{
        console.log("hello playwright");
    })
    
    test("sample test execution3",()=>{
        console.log("hello playwright");
    })

})


// test.only("sample test execution4",()=>{
//     console.log("hello playwright");
// })

test("sample test execution5",()=>{
    console.log("hello playwright");
})



//tests.skip 

test("sample test execution6",()=>{
    test.skip()
    console.log("hello playwright");
})

test("sample test execution7",async({page,browserName})=>{
    
    console.log("hello playwright");
})
test.skip(({browserName})=>browserName==='chromium')
test.describe("Group of test cses1", async()=>{

    test("sample test execution1",()=>{
        console.log("hello playwright");
    })
    
    test("sample test execution2",()=>{
        console.log("hello playwright");
    })
    
    test("sample test execution3",()=>{
        console.log("hello playwright");
    })

})

//tests.fixMee 

test.fixme("sample test execution12",()=>{
    console.log("hello playwright");
})

//tests.slow 

test("sample test execution8",()=>{
    test.slow()
    console.log("hello playwright");
})
test("sample test execution9",({browserName})=>{
    test.slow(({browserName})=>browserName==="chromium")
    console.log("hello playwright");
})

//tests.fail() 

test("sample test execution10",()=>{
    test.fail()
    console.log("hello playwright");
})