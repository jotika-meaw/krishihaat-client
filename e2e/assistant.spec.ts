import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test.describe("harvest assistant", () => {
  test("buyer sees the friendly not-configured error bubble", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/assistant");
    await expect(page.getByRole("heading", { name: "Harvest assistant" })).toBeVisible();

    await page.getByLabel("Ask the harvest assistant").fill("10 kg of good mango in Dhaka this month");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText(/couldn't answer just now/)).toBeVisible();
    await expect(page.getByText(/The AI assistant is not configured yet/).first()).toBeVisible();
    await expect(page).toHaveURL(/\/assistant$/);
    await expect(page.getByLabel("Ask the harvest assistant")).toBeEnabled();
  });

  test("guest is redirected to login", async ({ page }) => {
    await page.goto("/assistant");
    await expect(page).toHaveURL(/\/login\?redirect=%2Fassistant$/);
    await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  });
});
