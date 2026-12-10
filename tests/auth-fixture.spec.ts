import {test} from '../fixture/auth.fixture';

import{expect} from '@playwright/test';

test('new storage state fixture', async ({ page }) => {


await page.goto('https://www.saucedemo.com/inventory.html');
await expect(page.locator('.title')).toHaveText('Products');
await page.locator("#add-to-cart-sauce-labs-backpack").click();  


})