import {test as baseTest} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage";
import { Logout } from "../pages/Logout";


type MyFixture={
    loginPage:LoginPage;
    logoutPage:Logout;

}

export const test =baseTest.extend<MyFixture>({

    loginPage:async({page},use)=>{
    const loginPage=new LoginPage(page);
    loginPage.openApplication();
    loginPage.login("standard_user","secret_sauce");
    await use(loginPage);
    const logoutPage=new Logout(page)
    logoutPage.clickOnMenu();
    logoutPage.clickonLogoutButton()
 }
  

}


)
