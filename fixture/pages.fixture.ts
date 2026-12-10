import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/Login_page';
import { ProductPage } from '../pages/Product_page';
import { CartPage } from '../pages/Cart_page';
import { CheckoutPage } from '../pages/Checkout_page';

type myfixture = {
    loginPage: LoginPage;
    productPage: ProductPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
}


export const mytest= test.extend<myfixture>({
    loginPage: async ({ page }, use) => {await use( new LoginPage(page));},
    productPage: async ({ page }, use) => {await use( new ProductPage(page));},
    cartPage: async ({ page }, use) => {await use( new CartPage(page));},
    checkoutPage: async ({ page }, use) => {await use( new CheckoutPage(page));}
})
