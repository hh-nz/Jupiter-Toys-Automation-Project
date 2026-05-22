import { Page, Locator, expect } from "@playwright/test";

export class ContactPage {
  readonly forenameInput: Locator;
  readonly emailInput: Locator;
  readonly messageInput: Locator;
  readonly submitButton: Locator;
  readonly forenameError: Locator;
  readonly emailError: Locator;
  readonly messageError: Locator;
  readonly successAlert: Locator;

  constructor(private page: Page) {
    this.forenameInput = page.locator("#forename");
    this.emailInput = page.locator("#email");
    this.messageInput = page.locator("#message");
    this.submitButton = page.getByRole("link", { name: "Submit", exact: true });
    this.forenameError = page.locator("#forename-err");
    this.emailError = page.locator("#email-err");
    this.messageError = page.locator("#message-err");
    this.successAlert = page.locator(".alert-success");
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async fillMandatoryFields(forename: string, email: string, message: string) {
    await this.forenameInput.fill(forename);
    await this.emailInput.fill(email);
    await this.messageInput.fill(message);
  }

  async verifyErrorMessagesDisplayed() {
    await expect(this.forenameError).toBeVisible();
    await expect(this.emailError).toBeVisible();
    await expect(this.messageError).toBeVisible();
  }

  async verifyErrorMessagesHidden() {
    await expect(this.forenameError).toBeHidden();
    await expect(this.emailError).toBeHidden();
    await expect(this.messageError).toBeHidden();
  }

  async verifySuccessMessage(forename: string) {
    // Contact form submissions can take time to process, so we wait up to 30 seconds for the success message to appear
    await expect(this.successAlert).toContainText(`Thanks ${forename}`, {
      timeout: 30000,
    });
  }
}
