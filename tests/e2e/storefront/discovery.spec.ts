import { expect, test } from "@playwright/test";

test.describe("mobile product discovery", () => {
  test("filters, understands, and adds a suitable product", async ({ page }) => {
    await page.goto("/products");
    await page.getByRole("button", { name: "3–5 Years" }).click();
    await expect(page.getByRole("status")).toContainText("product");
    await page
      .getByRole("link", { name: /wooden alphabet puzzle board/i })
      .first()
      .click();
    await expect(page.getByRole("heading", { name: "Safety guidance" })).toBeVisible();
    await page.getByRole("button", { name: /add to cart/i }).click();
    await expect(page.getByRole("button", { name: /added to cart/i })).toBeVisible();
  });

  test("keeps filter recovery and navigation keyboard operable", async ({ page }) => {
    await page.goto("/products?q=does-not-exist");
    await expect(page.getByText(/no learning treasures matched/i)).toBeVisible();
    await page.getByRole("button", { name: /clear filters/i }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/products$/);
  });
});
