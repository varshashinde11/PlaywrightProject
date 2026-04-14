import{test,expect} from '@playwright/test'

import { LoginPage } from '../../pages/LoginPage'

const url="https://rahulshettyacademy.com/client"
const email="varshapshinde20@gmail.com"
const pass="varsha@123"
const incorrectPassword="var@1234"
let loginPage :LoginPage
test.beforeEach("Pre-condition for the test cases",async({page})=>{
    loginPage=new LoginPage(page)

   await loginPage.launchURL(url)
})
test("valid login test",async({page})=>{
    
    await loginPage.loginIntoApplication(email,pass)
    await expect(loginPage.homePageIdentifier).toBeVisible()

})

test("Invalid login test",async({page})=>{
    const loginPage=new LoginPage(page)
    await loginPage.launchURL(url)
    await loginPage.loginIntoApplication(email,incorrectPassword)
    await expect(loginPage.errorMsg).toContainText("Incorrect email or password")

    

})














