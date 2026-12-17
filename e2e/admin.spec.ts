import { expect, test } from "@playwright/test";
import { ACCOUNTS, expectToast, login, uniq, visibleRow } from "./helpers";

test.describe("admin", () => {
  test("overview stat cards and revenue chart render", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await expect(page).toHaveURL(/\/dashboard\/admin$/);
    await expect(page.getByRole("heading", { name: "Platform overview" })).toBeVisible();
    for (const label of ["Total users", "Operators", "Total batches", "Total revenue"]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "Revenue by crop category" })).toBeVisible();
    await expect(page.locator(".recharts-wrapper").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Orders per month" })).toBeVisible();
  });

  test("crops: add, edit, deactivate and delete a crop", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await page.goto("/dashboard/admin/crops");
    const cropName = `E2E Crop ${uniq()}`;
    const editedName = `E2E Crop Edited ${uniq()}`;

    await page.getByRole("button", { name: "Add crop" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Add a crop" })).toBeVisible();
    await dialog.getByLabel("Name", { exact: true }).fill(cropName);
    await dialog.getByLabel("Season").fill("May to June");
    await dialog.getByLabel("Image URL").fill("https://picsum.photos/600/400");
    await dialog.getByLabel("Short description").fill("E2E test crop description for automated testing.");
    await dialog.getByRole("button", { name: "Add crop" }).click();
    await expectToast(page, "Crop added");
    await expect(visibleRow(page, cropName)).toBeVisible();

    await visibleRow(page, cropName).getByRole("button", { name: "Edit" }).click();
    const editDialog = page.getByRole("dialog");
    await expect(editDialog.getByRole("heading", { name: "Edit crop" })).toBeVisible();
    await editDialog.getByLabel("Name", { exact: true }).fill(editedName);
    await editDialog.getByRole("button", { name: "Save crop" }).click();
    await expectToast(page, "Crop updated");
    await expect(visibleRow(page, editedName)).toBeVisible();

    await visibleRow(page, editedName).getByRole("button", { name: "Deactivate" }).click();
    await expectToast(page, `${editedName} deactivated`);
    await expect(visibleRow(page, editedName)).toContainText("Inactive");

    await visibleRow(page, editedName).getByRole("button", { name: `Delete ${editedName}` }).click();
    const confirm = page.getByRole("alertdialog");
    await expect(confirm.getByRole("heading", { name: `Delete ${editedName}?` })).toBeVisible();
    await confirm.getByRole("button", { name: "Delete crop" }).click();
    await expectToast(page, `${editedName} deleted`);
    await expect(page.locator("body")).not.toContainText(editedName);
  });

  test("deleting an in-use crop shows the in-use error toast", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await page.goto("/dashboard/admin/crops");
    await visibleRow(page, "Himsagar Mango").getByRole("button", { name: "Delete Himsagar Mango" }).click();
    const confirm = page.getByRole("alertdialog");
    await expect(confirm.getByRole("heading", { name: "Delete Himsagar Mango?" })).toBeVisible();
    await confirm.getByRole("button", { name: "Delete crop" }).click();
    await expectToast(page, /This crop is used by \d+ batch\(es\)\. Make it inactive instead\./);
    await expect(visibleRow(page, "Himsagar Mango")).toBeVisible();
  });

  test("users: role tabs, search, verify then unverify an operator", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await page.goto("/dashboard/admin/users");
    await expect(page.getByRole("heading", { name: "Users", exact: true })).toBeVisible();

    await page.getByRole("button", { name: /Operators/ }).click();

    await page.getByLabel("Search users").fill(ACCOUNTS.operator3.email);
    const row = visibleRow(page, ACCOUNTS.operator3.email);
    await expect(row).toBeVisible();
    // Normalise state if a previous interrupted run left this operator verified.
    if ((await row.getByRole("button", { name: "Unverify" }).count()) > 0) {
      await row.getByRole("button", { name: "Unverify" }).click();
      await expectToast(page, /unverified/);
      await expect(visibleRow(page, ACCOUNTS.operator3.email)).toContainText("Waiting");
    }
    await visibleRow(page, ACCOUNTS.operator3.email).getByRole("button", { name: "Verify" }).click();
    await expectToast(page, /Samity verified/);
    await expect(visibleRow(page, ACCOUNTS.operator3.email)).toContainText("Verified");
    await expect(visibleRow(page, ACCOUNTS.operator3.email)).not.toContainText("Waiting");

    await visibleRow(page, ACCOUNTS.operator3.email).getByRole("button", { name: "Unverify" }).click();
    await expectToast(page, /is unverified|unverified/);
    await expect(visibleRow(page, ACCOUNTS.operator3.email)).toContainText("Waiting");
  });

  test("all batches status tabs filter", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await page.goto("/dashboard/admin/batches");
    await expect(page.getByRole("heading", { name: "All batches" })).toBeVisible();

    for (const [label, badge] of [
      ["Open", "Open"],
      ["Dispatched", "Dispatched"],
      ["Delivered", "Delivered"],
      ["Cancelled", "Cancelled"],
    ] as const) {
      const tab = page.getByRole("button", { name: new RegExp(`^${label}`) });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect(visibleRow(page, badge)).toBeVisible();
    }
  });

  test("transactions status tabs and total revenue", async ({ page }) => {
    await login(page, ACCOUNTS.admin.email, ACCOUNTS.admin.password);
    await page.goto("/dashboard/admin/transactions");
    await expect(page.getByRole("heading", { name: "Transactions" })).toBeVisible();
    await expect(page.getByText("Total valid revenue", { exact: true })).toBeVisible();
    await expect(page.locator("body")).toContainText("৳");

    for (const [label, badge] of [
      ["Valid", "Valid"],
      ["Failed", "Failed"],
      ["Cancelled", "Cancelled"],
    ] as const) {
      const tab = page.getByRole("button", { name: label, exact: true });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-pressed", "true");
      await expect(visibleRow(page, badge)).toBeVisible();
    }
    await expect(page.getByText("Total valid revenue", { exact: true })).toBeVisible();
  });
});
