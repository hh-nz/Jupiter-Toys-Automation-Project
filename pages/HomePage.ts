import { Page } from "@playwright/test";

export class HomePage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto("/");
  }

  async clickContact() {
    await this.page.getByRole("link", { name: "Contact" }).click();
  }

  async clickShop() {
    await this.page.getByRole("link", { name: "Shop", exact: true }).click();
  }
}
