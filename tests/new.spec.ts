// import {test} from '../fixture/auth.fixture';
 
// import { expect } from '@playwright/test';

// test('new inventory test', async ({ page }) => {


// await page.goto('https://www.saucedemo.com/inventory.html');
// await expect(page.locator('.title')).toHaveText('Products');
// await page.locator("#add-to-cart-sauce-labs-backpack").click();  


// })

import { test,expect } from '@playwright/test';


const data = [

    {
        "username": "standard_user",
        "password": "secret_sauce"
    },
    {
        "username": "performance_glitch_user",
        "password": "secret_sauce"
    },
    {
        "username": "problem_user",
        "password": "secret_sauce"  
    },
    {
        "username": "visual_user",
        "password": "secret_sauce"
    }
]


for (const d of data) {

    test(`new inventory test for ${d.username}`, async ({ page }) => {
        await page.goto('https://www.saucedemo.com');

        await page.fill('#user-name', d.username);
        await page.fill('#password', d.password);

        await page.click('#login-button');



    })
}

