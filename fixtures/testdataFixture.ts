import {test as baseTest} from "@playwright/test";

type Myfixture={
    loginData:any,
    inputData:any
}


export const test =baseTest.extend<Myfixture>({
    loginData:{
        username:"Admin",
        password:"admin123"
    },
    inputData:{
        firstname:"swagath",
        lastname:"bittu",
        email:"swagath@gmail.com"

    }
})
export {expect} from"@playwright/test";