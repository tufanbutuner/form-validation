import { expect, test } from "@playwright/test";

test.describe("DWP Form Application", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173/");
    await page.waitForLoadState("networkidle");
  });

  test("should display form with all required fields", async ({ page }) => {
    await expect(page.locator("#name")).toBeVisible();
    await expect(page.locator("#email")).toBeVisible();
    await expect(page.locator("#phone")).toBeVisible();
    await expect(page.locator("#dob")).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test("should show validation errors for empty form", async ({ page }) => {
    await page.getByRole("button", { name: "Submit" }).click();

    await expect(page.locator("#name-error")).toContainText("required");
    await expect(page.locator("#email-error")).toContainText("required");
    await expect(page.locator("#phone-error")).toContainText("required");
    await expect(page.locator("#dob-error")).toContainText("required");
  });

  test("should validate email format", async ({ page }) => {
    await page.fill("#name", "John Doe");
    await page.fill("#email", "invalid-email");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1990-01-01");

    await page.click('button[type="submit"]');

    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#email-error")).toContainText(
      "valid email address"
    );
  });

  test("should validate name format", async ({ page }) => {
    await page.fill("#name", "J");
    await page.fill("#email", "john@example.com");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1990-01-01");

    await page.click('button[type="submit"]');

    await expect(page.locator("#name-error")).toBeVisible();
    await expect(page.locator("#name-error")).toContainText("valid name.");
  });

  test("should submit valid form and show success banner", async ({ page }) => {
    await page.fill("#name", "John Doe");
    await page.fill("#email", "john@example.com");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1990-01-01");

    await page.click('button[type="submit"]');

    await expect(page.locator("#success-banner")).toBeVisible();
    await expect(page.locator("#success-banner h2")).toHaveText("Success");
  });

  test("should add submission to table", async ({ page }) => {
    await page.fill("#name", "John Doe");
    await page.fill("#email", "john@example.com");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1990-01-01");

    await page.click('button[type="submit"]');

    await expect(page.locator("#submissions-body tr")).toHaveCount(1);

    const firstRow = page.locator("#submissions-body tr").first();
    await expect(firstRow.locator("td").nth(0)).toHaveText("John Doe");
    await expect(firstRow.locator("td").nth(1)).toHaveText("john@example.com");
  });

  test("should remove submission and show removal banner", async ({ page }) => {
    await page.fill("#name", "John Doe");
    await page.fill("#email", "john@example.com");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1990-01-01");
    await page.click('button[type="submit"]');

    await expect(page.locator("#submissions-body tr")).toHaveCount(1);

    await page.click('button:has-text("Remove")');

    await expect(page.locator("#removal-banner")).toBeVisible();
    await expect(page.locator("#submissions-body tr")).toHaveCount(0);
  });

  test("should persist data after page reload", async ({ page }) => {
    await page.fill("#name", "Jane Smith");
    await page.fill("#email", "jane@example.com");
    await page.fill("#phone", "07123456789");
    await page.fill("#dob", "1985-05-15");
    await page.click('button[type="submit"]');

    await expect(page.locator("#submissions-body tr")).toHaveCount(1);

    await page.reload();

    await expect(page.locator("#submissions-body tr")).toHaveCount(1);
    await expect(
      page.locator("#submissions-body tr").first().locator("td").nth(0)
    ).toHaveText("Jane Smith");
  });

  test("should clear errors when user starts typing", async ({ page }) => {
    await page.click('button[type="submit"]');

    await expect(page.locator("#name-error")).toBeVisible();

    await page.fill("#name", "John");

    await expect(page.locator("#name-error")).toHaveText("");
  });
});
