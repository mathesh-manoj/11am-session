import {test} from '@playwright/test'
import testdata from '../datas/credentials.json'



for (const d of testdata) {

    test(`new inventory test for ${d.username}`, async ({ page }) => {
        await page.goto('https://www.saucedemo.com');

        await page.fill('#user-name', d.username);
        await page.fill('#password', d.password);

        await page.click('#login-button');



    })
}