import {test,expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { DashboardPage } from '../../pages/DashboardPage'

const url="https://rahulshettyacademy.com/client"
const email="varshapshinde20@gmail.com"
const pass="varsha@123"
let productName="ZARA COAT 3"

let loginPage:LoginPage
let dashboardPage:DashboardPage

test.beforeEach(async ({page})=>{
    //Object creation of diff pages
    //launch the url
    //Login into the application

    loginPage =new LoginPage(page)
    dashboardPage=new DashboardPage(page)
    await loginPage.launchURL(url)
    await loginPage.loginIntoApplication(email, pass)


})

test("validate user is able to add the product to the cart",async()=>{
    await dashboardPage.searchAndAddToCart(productName)
    await expect(dashboardPage.addToCartSuccMsg).toHaveText("Product Added To Cart")
})

test("Validate if the able to view the product details",async()=>{
    await dashboardPage.searchAndViewButton(productName)
    await expect(dashboardPage.pdpProductPrice).toHaveText(productName)
})