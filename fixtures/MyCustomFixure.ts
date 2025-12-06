import {test as baseTest} from "@playwright/test"

type MyFixures={
    fixures1:any;
}

type MyWorkerFixture={
    workerfixture1:any;
}

export const test=baseTest.extend<MyFixures,MyWorkerFixture>({
fixures1:async({},use)=>{
    const fixures1="I am fixure1";
    console.log("Before part of Fixure 1")
    await use(fixures1);
    console.log("after part of fixure1")
},
workerfixture1:[async({}, use )=>{
    const workerfixture1="I am workerfixture1";
    console.log("Before part of workerfixture 1")
    await use( );
    console.log("after part of workerfixture1")
},{scope:"worker"}]

})