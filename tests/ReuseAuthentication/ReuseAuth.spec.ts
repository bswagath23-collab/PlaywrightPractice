import {expect,test} from "@playwright/test";

test.beforeEach("Verify login into Orange HRM Dashboar",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    // await page.locator("input[name=username]").fill("Admin");
    // await page.locator("input[name=password]").fill("admin123");
    // await page.getByRole("button",{name:" Login "}).click()
    // await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveText("Dashboard")

})

test("Verify apply leave card navigation in Dashboard",async({page})=>{

    await expect(page.getByText("Quick Launch")).toBeVisible();
    await expect(page.getByRole('button', { name: 'Apply Leave' })).toBeVisible();
    await page.getByRole('button', { name: 'Apply Leave' }).click();
    await expect(page.getByRole("heading",{name:"Apply Leave"})).toBeVisible();



}

)