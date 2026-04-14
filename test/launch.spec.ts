import{test,expect} from '@playwright/test'

test("validate the launch of the application",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client")
});

