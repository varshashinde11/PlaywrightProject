import { Locator, Page } from "@playwright/test";

export class DashboardPage{
    //locators
    //methods
    page:Page;
    products:Locator;
    addToCartSuccMsg:Locator;
    pdpProductName:Locator;
     pdpProductPrice:Locator;
    constructor(page:Page){
        this.page=page;
        this.products=this.page.locator("div.card-body");
        this.addToCartSuccMsg=this.page.locator("#toast-container");
        this.pdpProductName=this.page.locator("div.container h2");
        this.pdpProductPrice=this.page.locator("div.container h3");

    }

    async searchAndAddToCart(productName:string){
        await this.products.first().waitFor();
        //count()-which return the total number of matching elememnt with the locator

        const countOfProduct=await this.products.count() ;//5[0,1,2,3,4,5] 
        for (let i=0;i<countOfProduct;i++){
            //get the text value of all the producer one by one and compare if it is matching with iphone13
            //pro or not .if it is matching click on add to cart
               
           const productText=await this.products.nth(i).locator("h5").textContent();//div.card-body h5
            if(productText===productName){
                await this.products.nth(i).locator("button").last().click();
                break;
            }

        }
    }

     async searchAndViewButton(productName:string){
        await this.products.first().waitFor();
        //count()-which return the total number of matching elememnt with the locator

        const countOfProduct=await this.products.count() ;//5[0,1,2,3,4,5] 
        for (let i=0;i<countOfProduct;i++){
            //get the text value of all the producer one by one and compare if it is matching with iphone13
            //pro or not .if it is matching click on add to cart
               
           const productText=await this.products.nth(i).locator("h5").textContent();//div.card-body h5
            if(productText===productName){
                await this.products.nth(i).locator("button").last().click();
                break;
            }

        }
    }
}