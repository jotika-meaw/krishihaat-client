import { expect, test, type TestInfo } from "@playwright/test";
import { ACCOUNTS, expectToast, login, logoutFromAvatarMenu, selectBaseOption, uniq } from "./helpers";

const isMobile = (testInfo: TestInfo) => testInfo.project.name === "mobile";

test.describe("authentication", () => {
  test("wrong password shows an error toast", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email", { exact: true }).fill(ACCOUNTS.buyer.email);
    await page.getByLabel("Password", { exact: true }).fill("Wrong@9999");
    await page.getByRole("button", { name: "Log in", exact: true }).click();
    await expectToast(page, "Email or password is incorrect");
    await expect(page).toHaveURL(/\/login/);
  });

  test("login redirects to the redirect param", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password, "/dashboard/user/orders");
    await expect(page).toHaveURL(/\/dashboard\/user\/orders$/);
    await expect(page.getByRole("heading", { name: "My orders" })).toBeVisible();
  });

  test("logged-in user visiting /login is sent to their dashboard", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await expect(page).toHaveURL(/\/dashboard\/user$/);
    await page.goto("/login");
    await expect(page).toHaveURL(/\/dashboard\/user$/);
  });

  test("logged-out visit to an admin route goes to login with redirect", async ({ page }) => {
    await page.goto("/dashboard/admin");
    await expect(page).toHaveURL(/\/login\?redirect=%2Fdashboard%2Fadmin$/);
    await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  });

  test("reload on a private route keeps you logged in", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/dashboard/user/orders");
    await expect(page.getByRole("heading", { name: "My orders" })).toBeVisible();
    await page.reload();
    await expect(page).toHaveURL(/\/dashboard\/user\/orders$/);
    await expect(page.getByRole("heading", { name: "My orders" })).toBeVisible();
  });

  test("buyer opening the admin dashboard is sent to the buyer dashboard", async ({ page }) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/dashboard/admin");
    await expect(page).toHaveURL(/\/dashboard\/user$/);
  });

  test("registering a new buyer shows password errors first, then lands on the buyer dashboard", async ({ page }) => {
    const email = `e2e-buyer-${uniq()}@example.com`;
    await page.goto("/register");
    await page.getByRole("button", { name: /Buyer/ }).click();
    await page.getByLabel("Full name").fill("E2E Buyer");
    await page.getByLabel("Email", { exact: true }).fill(email);
    await page.getByLabel("Phone").fill("01712-345678");
    await selectBaseOption(page, "#register-district", "Dhaka");
    await page.getByLabel("Password", { exact: true }).fill("abc");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByText("Use at least 6 characters")).toBeVisible();
    await expect(page.getByText("One uppercase letter")).toBeVisible();

    await page.getByLabel("Password", { exact: true }).fill("User@1234");
    await page.getByRole("button", { name: "Create account" }).click();
    await expectToast(page, "Account created — welcome to KrishiHaat");
    await expect(page).toHaveURL(/\/dashboard\/user$/);
  });

  test("registering a new operator lands on the operator dashboard with the verification banner", async ({ page }) => {
    const email = `e2e-operator-${uniq()}@example.com`;
    await page.goto("/register?role=operator");
    await page.getByRole("button", { name: /Farmer group/ }).click();
    await page.getByLabel("Farm or group name").fill(`E2E Farm ${uniq()}`);
    await page.getByLabel("Full name").fill("E2E Operator");
    await page.getByLabel("Email", { exact: true }).fill(email);
    await page.getByLabel("Phone").fill("01812-345678");
    await selectBaseOption(page, "#register-district", "Rajshahi");
    await page.getByLabel("Password", { exact: true }).fill("Operator@123");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL(/\/dashboard\/operator$/);
    await expect(page.getByText("Your account is waiting for admin verification.")).toBeVisible();
  });

  test("logout from the avatar menu", async ({ page }, testInfo) => {
    await login(page, ACCOUNTS.buyer.email, ACCOUNTS.buyer.password);
    await page.goto("/");
    await logoutFromAvatarMenu(page);
    await expectToast(page, "You are logged out");
    await expect(page.getByRole("button", { name: "Account menu" })).toHaveCount(0);
    if (!isMobile(testInfo)) {
      await expect(page.getByRole("link", { name: "Log in", exact: true }).first()).toBeVisible();
    }
  });
});
