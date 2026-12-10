import { Page, Locator } from '@playwright/test';
import { BasePage } from './Base_page';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
  }

  async getCartItemCount(): Promise<number> {
    await this.checkoutButton.waitFor();
    return await this.cartItems.count();
  }

  async checkout(): Promise<void> {
    await this.click(this.checkoutButton);
  }
}
