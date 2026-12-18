import { createBdd, DataTable } from "playwright-bdd";

import {expect} from '@playwright/test'
import { LoginPage } from "../../pages/Login_page";



const {Given , When , Then} = createBdd()

Given("the user is on he Login",async({page})=>{

    await page.goto("https://www.saucedemo.com/")
})

When("the user enter the valid credentials",async({page})=>{

    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")

})


Then("click the login button",async({page})=>{
    await page.locator("#login-button").click()

})


Then("the inventory shoud be displayed",async({page})=>{
    await expect(page).toHaveURL(/inventory.html/)

})


When("the user enter the invalid credentials",async({page})=>{

     await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("ldkfnskldn")
})

Then("the login error msg shoud be displayed",async({page})=>{

    await expect(page.locator('[data-test="error"]')).toBeVisible()

})



When("the user enter {string} and {string}",async({page},username,password)=>{
     await page.locator("#user-name").fill(username)
     await page.locator("#password").fill(password)
})

Then("the login result shoud be {string}",async({page},result)=>{
    if(result === "success"){
        await expect(page).toHaveURL(/inventory.html/)
    }
    else {
    await expect(page.locator('[data-test="error"]')).toBeVisible()
    }
})


When("the user enter the following credentials",async({page},dataTable)=>{
    const credentials = dataTable.hashes()[0]
    await page.locator("#user-name").fill(credentials.username)
    await page.locator("#password").fill(credentials.password)

})


Given("user is on the login page",async({page})=>{

const loginPage = new LoginPage(page)

await loginPage.navigate("https://www.saucedemo.com/")

})

When("user enter the username{string}",async({page},username)=>{

const loginPage = new LoginPage(page)
await loginPage.username(username)

})

When("the user enter the password{string}",async({page},password)=>{

const loginPage = new LoginPage(page)
await loginPage.password(password)

})


Then("click the login function",async({page})=>{

const loginPage = new LoginPage(page)
await loginPage.login() 

});