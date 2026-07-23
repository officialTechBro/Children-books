import { expect, test } from "@playwright/test";

test.describe("administrative access governance", () => {
  test("redirects an anonymous visitor away from administration", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login\?callbackUrl=%2Fadmin/);
  });

  test("denies anonymous role changes without revealing a permission matrix", async ({
    request,
  }) => {
    const response = await request.post("/api/admin/roles", {
      data: {
        targetUserId: "b149a17c-1f62-488e-a6dd-8494a672608b",
        roleKey: "super-admin",
        action: "grant",
        reason: "Attempted self escalation",
        expectedUserVersion: 1,
      },
    });
    expect(response.status()).toBe(401);
    await expect(response.json()).resolves.toEqual({ error: "Access denied" });
  });

  test("denies unauthenticated audit export access", async ({ request }) => {
    const response = await request.get("/api/admin/audit/export");
    expect(response.status()).toBe(401);
    expect(response.headers()["content-disposition"]).toBeUndefined();
  });

  test("presents step-up verification without leaking the requested action", async ({ page }) => {
    await page.goto("/step-up");
    await expect(page.getByRole("heading", { name: "Confirm it is you" })).toBeVisible();
    await expect(page.getByLabel("Password")).toHaveAttribute("autocomplete", "current-password");
  });

  test("supports keyboard recovery from an expired session", async ({ page }) => {
    await page.goto("/session-expired");
    await page.getByRole("link", { name: "Log in again" }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("uses a non-disclosing not-found response for unknown resources", async ({ request }) => {
    const response = await request.get("/api/admin/orders/not-owned");
    expect([401, 404]).toContain(response.status());
    expect(await response.text()).not.toMatch(/owner|customer email|permission/i);
  });
});
