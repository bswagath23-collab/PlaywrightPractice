import {expect,test} from "@playwright/test";
import registrationdata from "../../testdata/registration.json"
test.beforeEach("Verify login into Orange HRM Dashboar",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    // await page.locator("input[name=username]").fill("Admin");
    // await page.locator("input[name=password]").fill("admin123");
    // await page.getByRole("button",{name:" Login "}).click()
    // await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveText("Dashboard")

})

test("Verify apply leave card navigation in Dashboard",async({page})=>{

    
    await expect(page.getByText("Quick Launch")).toBeVisible();
    await expect(page.getByRole('button', { name: 'Timesheets' })).toBeVisible();
    await page.getByRole('button', { name: 'Timesheets' }).click();

    await expect(page.getByRole('heading', { name: 'Select Employee' })).toHaveText("Select Employee");

})
test("Verify Recruitement navigation in Dashboard",async({page})=>{

    await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
    await page.getByRole('link', { name: 'Recruitment' }).click()
    await expect(page.getByRole("heading",{name:"Recruitment"})).toBeVisible();

    await expect(page.getByRole("button",{name:"Add"})).toBeVisible();
    await page.getByRole("button",{name:"Add"}).click();
    await expect(page.getByRole("heading",{name:'Add Candidate'})).toBeVisible();

})

//when you are executing data with one test data
// test("Add candidate for recruitement",async({page})=>{

//     await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
//     await page.getByRole('link', { name: 'Recruitment' }).click()
//     await expect(page.getByRole("heading",{name:"Recruitment"})).toBeVisible();

//     await expect(page.getByRole("button",{name:"Add"})).toBeVisible();
//     await page.getByRole("button",{name:"Add"}).click();
//     await expect(page.getByRole("heading",{name:'Add Candidate'})).toBeVisible();
//     await page.locator("input[name=firstName]").fill(registrationdata.firstname);
//     await page.locator("input[name=lastName]").fill(registrationdata.firstname);
//     await page.getByPlaceholder("Type here").first().fill(registrationdata.email);
//     await page.getByRole("button",{name:'Save'}).click();
//     await expect(page.getByRole("heading",{name:'Application Stage'})).toBeVisible();

// }
// )
//if you want to execute same testcase with multiple test data
registrationdata.forEach((data)=>{
    test("Add candidates for recruitements"+data.firstname,async({page})=>{

        await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
        await page.getByRole('link', { name: 'Recruitment' }).click()
        await expect(page.getByRole("heading",{name:"Recruitment"})).toBeVisible();
    
        await expect(page.getByRole("button",{name:"Add"})).toBeVisible();
        await page.getByRole("button",{name:"Add"}).click();
        await expect(page.getByRole("heading",{name:'Add Candidate'})).toBeVisible();
        await page.locator("input[name=firstName]").fill(data.firstname);
        await page.locator("input[name=lastName]").fill(data.firstname);
        await page.getByPlaceholder("Type here").first().fill(data.email);
        await page.getByRole("button",{name:'Save'}).click();
        await expect(page.getByRole("heading",{name:'Application Stage'})).toBeVisible();
    
    }
    )

})
