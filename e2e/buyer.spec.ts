import { expect, test } from "@playwright/test";
import { ACCOUNTS, expectToast, login, openBatchDetail, uniq } from "./helpers";

const HIMSAGAR_TITLE = "Rajshahi Himsagar Mango, early harvest";

test.describe("buyer dashboard and ordering", () => {
  test("overview stat cards show numbers", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await expect(page).toHaveURL(/\/dashboard\/user$/);
    for (const label of ["Total orders", "Active orders", "Kg purchased", "Total spent"]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "Recent orders" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Arriving next" })).toBeVisible();
    await expect(page.locator("body")).toContainText("Here is where your pre-orders stand");
  });

  test("orders page status tabs filter via the URL", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/dashboard/user/orders");
    await expect(page.getByRole("heading", { name: "My orders" })).toBeVisible();

    for (const [label, value] of [
      ["Confirmed", "confirmed"],
      ["Dispatched", "dispatched"],
      ["Delivered", "delivered"],
    ] as const) {
      const tab = page.getByRole("link", { name: label, exact: true });
      await tab.click();
      await expect(page).toHaveURL(new RegExp(`status=${value}`));
      await expect(tab).toHaveAttribute("aria-current", "page");
      await expect(page.locator("body")).toContainText(`· ${label.toLowerCase()}`);
    }
  });

  test("payments page lists records", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/dashboard/user/payments");
    await expect(page.getByRole("heading", { name: "Payment history" })).toBeVisible();
    await expect(page.locator("body")).toContainText("Paid in total:");
    await expect(page.locator("body")).toContainText("KH-SEED-");
    await expect(page.locator("body")).toContainText("bKash");
  });

  test("guest sees the login-to-preorder prompt on batch details", async ({ page }) => {
    await openBatchDetail(page, HIMSAGAR_TITLE);
    const loginLink = page.getByRole("link", { name: "Log in to pre-order" });
    await expect(loginLink).toBeVisible();
    await expect(loginLink).toHaveAttribute("href", /\/login\?redirect=%2Fbatches%2F/);
  });

  test("operator sees that only buyers can place orders", async ({ page }) => {
    await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
    await openBatchDetail(page, HIMSAGAR_TITLE);
    await expect(page.getByText("Only buyers can place orders.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Pre-order now" })).toBeDisabled();
  });

  test("buyer preorder form: live total, over-available validation, gateway not configured", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await openBatchDetail(page, HIMSAGAR_TITLE);
    await page.getByRole("button", { name: /Pre-order now/ }).click();

    const quantity = page.getByRole("textbox", { name: "Kilograms", exact: true });
    await expect(quantity).toBeVisible();
    await expect(page.getByText(/5 kg × ৳120/)).toBeVisible();
    await expect(page.getByText("৳600", { exact: true })).toBeVisible();

    await quantity.fill("10");
    await expect(page.getByText(/10 kg × ৳120/)).toBeVisible();
    await expect(page.getByText("৳1,200", { exact: true })).toBeVisible();

    await quantity.fill("99999");
    await page.getByRole("button", { name: /Continue to payment/ }).click();
    await expect(page.getByText(/Only \d+ kg left in this batch/)).toBeVisible();

    await quantity.fill("10");
    await page.getByRole("button", { name: /Continue to payment/ }).click();
    await expectToast(page, "Payment gateway is not configured");
    await expect(page.getByRole("textbox", { name: "Kilograms", exact: true })).toBeVisible();
  });

  test("profile name change shows in the dashboard without logging out", async ({ page }) => {
    await login(page, ACCOUNTS.buyer2.email, ACCOUNTS.buyer2.password);
    await page.goto("/dashboard/profile");
    const newName = `Tanvir Ahmed E2E ${uniq()}`;
    await page.getByLabel("Full name").fill(newName);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expectToast(page, "Profile saved");
    await expect(page.getByRole("heading", { name: newName })).toBeVisible();
    await expect(page.locator("body")).toContainText(newName);
    await expect(page).toHaveURL(/\/dashboard\/profile$/);
    await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible();
  });
});
