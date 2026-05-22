import { Page, Locator } from "@playwright/test";

export class CartPage {
  constructor(private page: Page) {}

  private getCartRow(productName: string): Locator {
    return this.page.locator("tr.cart-item").filter({ hasText: productName });
  }

  async getProductPrice(productName: string): Promise<number> {
    const priceText = await this.getCartRow(productName)
      .locator("td")
      .nth(1)
      .innerText();
    return parseFloat(priceText.replace("$", ""));
  }

  async getProductSubtotal(productName: string): Promise<number> {
    const subtotalText = await this.getCartRow(productName)
      .locator("td")
      .nth(3)
      .innerText();
    return parseFloat(subtotalText.replace("$", ""));
  }

  async getTotal(): Promise<number> {
    const totalText = await this.page.locator(".total").innerText();
    return parseFloat(totalText.replace(/[^0-9.]/g, ""));
  }
}
