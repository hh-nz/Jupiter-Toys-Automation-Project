import { Page } from "@playwright/test";

export class ShopPage {
  constructor(private page: Page) {}

  async addProductToCart(productName: string, quantity: number) {
    const productCard = this.page
      .locator(".product")
      .filter({ hasText: productName });
    for (let i = 0; i < quantity; i++) {
      await productCard.getByRole("link", { name: "Buy" }).click();
    }
  }

  async goToCart() {
    await this.page.getByRole("link", { name: /Cart/ }).click();
  }
}
