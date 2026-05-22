import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ContactPage } from "../pages/ContactPage";
import { ShopPage } from "../pages/ShopPage";
import { CartPage } from "../pages/CartPage";

test.describe("Jupiter Toys Automation Suite", () => {
  let homePage: HomePage;
  let contactPage: ContactPage;
  let shopPage: ShopPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    contactPage = new ContactPage(page);
    shopPage = new ShopPage(page);
    cartPage = new CartPage(page);

    await homePage.navigate();
  });

  test("Test Case 1: Verify contact form error validation and resolution", async () => {
    await homePage.clickContact();
    await contactPage.submitForm();
    await contactPage.verifyErrorMessagesDisplayed();

    await contactPage.fillMandatoryFields(
      "Tester",
      "tester@example.com",
      "Test feedback message",
    );
    await contactPage.verifyErrorMessagesHidden();
  });

  // Requirement: Run this test 5 times to ensure 100% pass rate
  for (let i = 1; i <= 5; i++) {
    test(`Test Case 2 - Run ${i}/5: Verify contact form submission`, async () => {
      await homePage.clickContact();
      await contactPage.fillMandatoryFields(
        `TestUser${i}`,
        `TestUser${i}@example.com`,
        "Test Feedback message",
      );
      await contactPage.submitForm();
      await contactPage.verifySuccessMessage(`TestUser${i}`);
    });
  }

  test("Test Case 3: Verify shopping cart calculations", async () => {
    const itemsToBuy = [
      { name: "Stuffed Frog", qty: 2 },
      { name: "Fluffy Bunny", qty: 5 },
      { name: "Valentine Bear", qty: 3 },
    ];

    await homePage.clickShop();

    for (const item of itemsToBuy) {
      await shopPage.addProductToCart(item.name, item.qty);
    }

    await shopPage.goToCart();

    let calculatedSumOfSubtotals = 0;

    for (const item of itemsToBuy) {
      const price = await cartPage.getProductPrice(item.name);
      const expectedSubtotal = price * item.qty;
      const actualSubtotal = await cartPage.getProductSubtotal(item.name);

      // Verify the subtotal for each product is correct ($price * quantity)
      expect(actualSubtotal).toBeCloseTo(expectedSubtotal, 2);
      calculatedSumOfSubtotals += actualSubtotal;
    }

    // Verify that overall total equals the sum of subtotals
    const overallTotal = await cartPage.getTotal();
    expect(overallTotal).toBeCloseTo(calculatedSumOfSubtotals, 2);
  });
});
