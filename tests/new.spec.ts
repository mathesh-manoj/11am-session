// import {test} from '../fixture/auth.fixture';
 
// import { expect } from '@playwright/test';

// test('new inventory test', async ({ page }) => {


// await page.goto('https://www.saucedemo.com/inventory.html');
// await expect(page.locator('.title')).toHaveText('Products');
// await page.locator("#add-to-cart-sauce-labs-backpack").click();  


// })

import { test,expect } from '@playwright/test';



    test.only("new inventory test 1 @smoke", async ({ page ,browserName}) => {
      

    const username = process.env.SAMPLE_USER;
    const password = process.env.SAMPLE_PASSWORD;

        await page.goto('/');
        await page.fill('#user-name',username);
        await page.fill('#password', password);
        await page.click('#login-button');
        expect(page).toHaveURL(/inventory.html/);


    })
   test("new inventory test 2 @smoke", async ({ page ,browserName}) => {
     
        await page.goto('https://www.saucedemo.com');
        await page.fill('#user-name',"standard_user");
        await page.fill('#password', "secret_sauce");
        await page.click('#login-button');

    })



   test("new inventory test 3 @regression", async ({ page,browserName }) => {
    
        await page.goto('https://www.saucedemo.com');
        await page.fill('#user-name',"standard_user");
        await page.fill('#password', "secret_sauce");
        await page.click('#login-button');

    })

       test("new inventory test 4 @flacky", async ({ page ,browserName}) => {
       
        await page.goto('https://www.saucedemo.com');
        await page.fill('#user-name',"standard_user");
        await page.fill('#password', "secret_sauce");
        await page.click('#login-button');

    })


   test("new inventory test 5", async ({ page, browserName }) => {
      test.skip(browserName === 'firefox');
        await page.goto('https://www.saucedemo.com');
        await page.fill('#user-name',"standard_user");
        await page.fill('#password', "secret_sauce");
        await page.click('#login-button');

    })

   