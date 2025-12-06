import { chromium ,expect} from "@playwright/test";


 async function setUpAuth() {
    
    const browswer = await chromium.launch();
    const context=await browswer.newContext();
    const page=await context.newPage()

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await page.locator("input[name=username]").fill("Admin");
        await page.locator("input[name=password]").fill("admin123");
        await page.getByRole("button",{name:" Login "}).click()
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toHaveText("Dashboard")
        await page.context().storageState({path:"./playwright/.auth/auth.json"})
    
}
export default setUpAuth;