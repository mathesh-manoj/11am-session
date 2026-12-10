import { Page, Locator } from '@playwright/test';
import { BasePage } from './Base_page';
import { HeaderComponent } from '../components/Header_component';

export class ProductPage extends BasePage {
  readonly pageTitle: Locator;
  readonly addBackpackButton: Locator;
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.addBackpackButton = page.locator('#add-to-cart-sauce-labs-backpack');
    this.header = new HeaderComponent(page);
  }

  async addBackpackToCart(): Promise<void> {
    await this.click(this.addBackpackButton);
  }

  async openCart(): Promise<void> {
    await this.header.openCart();
  }
}
