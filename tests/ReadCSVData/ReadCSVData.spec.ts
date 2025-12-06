import {expect,test} from "@playwright/test";
import fs from "fs";
import {parse} from "csv-parse/sync";


const records =parse(fs.readFileSync("testdata/registr.csv"),{
    columns:true,
    skip_empty_lines:true

})

records.forEach((record)=>{
    test("Verify login into Orange HRM Dashboar "+record.first,async({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
        await page.getByRole('link', { name: 'Recruitment' }).click()
        await expect(page.getByRole("heading",{name:"Recruitment"})).toBeVisible();
        await expect(page.getByRole("button",{name:"Add"})).toBeVisible();
        await page.getByRole("button",{name:"Add"}).click();
        await expect(page.getByRole("heading",{name:'Add Candidate'})).toBeVisible();
        await page.locator("input[name=firstName]").fill(record.first);
        await page.locator("input[name=lastName]").fill(record.last);
        await page.getByPlaceholder("Type here").first().fill(record.email);
        await page.getByRole("button",{name:'Save'}).click();
        await expect(page.getByRole("heading",{name:'Application Stage'})).toBeVisible();
    })
})