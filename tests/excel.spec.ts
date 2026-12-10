import {test} from"@playwright/test"

import * as XLSX from 'xlsx';

const workbook = XLSX.readFile('./datas/Book1.xlsx');

const sheet = workbook.Sheets[workbook.SheetNames[0]];

const data = XLSX.utils.sheet_to_json(sheet);

for (const d of data) {

    test(`new inventory test for ${d.username}`, async ({ page }) => {
            await page.goto('https://www.saucedemo.com');
    
            await page.fill('#user-name',d.username);
            await page.fill('#password',d.password);
            await page.click('#login-button');


    })

}