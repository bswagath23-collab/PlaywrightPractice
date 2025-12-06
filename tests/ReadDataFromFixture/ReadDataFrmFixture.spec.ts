import {test,expect} from "../../fixtures/testdataFixture";


test("navigate to orangeHRM ",async({page,loginData,inputData})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("input[name=username]").fill(loginData.username);
    await page.locator("input[name=password]").fill(loginData.password);
    await page.getByRole("button",{name:" Login "}).click()
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveText("Dashboard")
  await expect(page.getByRole('link', { name: 'Recruitment' })).toBeVisible();
        await page.getByRole('link', { name: 'Recruitment' }).click()
        await expect(page.getByRole("heading",{name:"Recruitment"})).toBeVisible();
    
        await expect(page.getByRole("button",{name:"Add"})).toBeVisible();
        await page.getByRole("button",{name:"Add"}).click();
        await expect(page.getByRole("heading",{name:'Add Candidate'})).toBeVisible();
        await page.locator("input[name=firstName]").fill(inputData.firstname);
        await page.locator("input[name=lastName]").fill(inputData.lastname);
        await page.getByPlaceholder("Type here").first().fill(inputData.email);
        await page.getByRole("button",{name:'Save'}).click();
        await expect(page.getByRole("heading",{name:'Application Stage'})).toBeVisible();

})