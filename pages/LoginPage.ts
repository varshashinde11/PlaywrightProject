//Locators related to login page and methods related to login page


//username=page.locators
/*
//class -blueprint to create an object(total structure that you have define)
 
//ES6- ECMA SCRIPT 2015
//class is collection of properties and methods
//Class Name should be smilarto the file name(Emplyee.ts).class name should starts with capital letter.employee

//Access Modifier-it is basically permision to access a variable and methods

 

//Syntax:

class className{
//propertise-variables-locators
key:datatype
private key1:datatype
static key2:datatype="ABC"
readonly key 3:datatype

//method or function
 

//constructor -special type of function or method which helps us in terms of 
// initializing th e value of variable

//this -refers to the object of a class

*/
 
import { Page,Locator } from "playwright";

export class LoginPage{

    //Locators related to Login Page Ony
    page:Page
    username : Locator
    password:Locator
    loginBtn:Locator
    errorMsg:Locator
    homePageIdentifier:Locator

    //constructor -initializing the variable 

    constructor(page:Page){
        this.page=page
        this.username=this.page.getByPlaceholder("email@example.com");
        this.password=this.page.getByPlaceholder("enter your passsword");
        this.loginBtn=this.page.locator("#login");
        this.errorMsg=this.page.locator("#toast-container");
        this.homePageIdentifier=this.page.locator("[routerlink='/dashboard/myorders']")

    }

    //Methods related to login page

 async launchURL(url:string){
    await this.page.goto(url)

 }

 async loginIntoApplication(username:string,passsword:string){
    await this.username.fill(username)
    await this.password.fill(passsword)
    await this.loginBtn.click()

 }

 async invalidLogin(username:string,incorrectPassword:string)
 {
    await this.username.fill(username)
    await this.password.fill(incorrectPassword)
    await this.loginBtn.click()
 }
}