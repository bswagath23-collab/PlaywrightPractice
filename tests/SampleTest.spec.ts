import test from "@playwright/test"
import { Console } from "console"

test("sample test execution",()=>{
    console.log("hello playwright");


})


test("use async,await test execution",async({page})=>{
    console.log("hello playwright");
    await page. goto("https://www.google.com")
    await page.getByRole('link', { name: 'Gmail' }).click();


})