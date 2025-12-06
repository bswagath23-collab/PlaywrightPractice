import {test as baseTest} from "@playwright/test";

type testFixturee={
    testFixture1:any;
}
type testFixturee11={
    testFixture111:any;
}
type workFixturee={
    workFixture1:any;
}

export const test=baseTest.extend<testFixturee11,workFixturee>({
    testFixture111:async({},use)=>{
        const testFixture111="i am test fixture";
        console.log("before part of fixture1");
       await use(testFixture111);
       console.log("after fixture call")
    },
  
    workFixture1:[async({},use)=>{
        const workerfixture1="i am work fixture";
        console.log("before fixture call ");
        await use(workerfixture1);
        console.log("after fixture")
    },{scope:"worker"}]
})