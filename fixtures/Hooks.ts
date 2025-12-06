import {test as baseTest} from "@playwright/test"

type MyFixture={
    loginLogoutFixture: any;
}


export const test =baseTest.extend<MyFixture>({

   loginLogoutFixture:(async({page},use)=>{

    const loginLogoutFixture=undefined;
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    await use(loginLogoutFixture);

    await page.locator("#react-burger-menu-btn").click();
    await page.locator("#logout_sidebar_link").click();
    
   })

})