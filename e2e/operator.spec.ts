import { expect, test } from "@playwright/test";
import { ACCOUNTS, createBatchViaForm, expectToast, login, uniq, visibleRow } from "./helpers";

test.describe("operator", () => {
  test("unverified operator sees the banner and cannot add a batch", async ({ page }) => {
    await login(page, ACCOUNTS.operator3.email, ACCOUNTS.operator3.password);
    await expect(page).toHaveURL(/\/dashboard\/operator$/);
    await expect(page.getByText("Your account is waiting for admin verification.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Add batch" })).toBeDisabled();

    await page.goto("/dashboard/operator/add-batch");
    await expect(page.getByText("Your account is waiting for admin verification.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Almost there" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Publish batch" })).toHaveCount(0);
  });

  test("operator creates a batch, edits its price, dispatches and delivers it", async ({ page }) => {
    await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
    const title = `E2E Mango Batch ${uniq()}`;
    await createBatchViaForm(page, { title, crop: "Himsagar Mango", pricePerKg: 130 });

    const row = visibleRow(page, title);
    await expect(row).toContainText("৳130");

    await row.getByRole("button", { name: "Edit" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Edit batch" })).toBeVisible();
    await dialog.getByLabel(/Price per kg/).fill("145");
    await dialog.getByRole("button", { name: "Save changes" }).click();
    await expectToast(page, "Batch updated");
    await expect(visibleRow(page, title)).toContainText("৳145");

    await visibleRow(page, title).getByRole("button", { name: "Mark dispatched" }).click();
    await expectToast(page, "Batch marked dispatched");
    await expect(visibleRow(page, title)).toContainText("Dispatched");

    await visibleRow(page, title).getByRole("button", { name: "Mark delivered" }).click();
    await expectToast(page, "Batch marked delivered");
    await expect(visibleRow(page, title)).toContainText("Delivered");
  });

  test("operator cancels a created batch via the confirm dialog", async ({ page }) => {
    await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
    const title = `E2E Cancel Batch ${uniq()}`;
    await createBatchViaForm(page, { title, crop: "Langra Mango", pricePerKg: 110 });

    await visibleRow(page, title).getByRole("button", { name: "Cancel batch", exact: true }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog.getByRole("heading", { name: "Cancel this batch?" })).toBeVisible();
    await dialog.getByRole("button", { name: "Cancel batch and refund" }).click();
    await expectToast(page, "Batch cancelled");
    await expect(visibleRow(page, title)).toContainText("Cancelled");
  });

  test("operator deletes a batch without orders", async ({ page }) => {
    await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
    const title = `E2E Delete Batch ${uniq()}`;
    await createBatchViaForm(page, { title, crop: "Sundarbans Honey", pricePerKg: 900 });

    await visibleRow(page, title).getByRole("button", { name: `Delete ${title}` }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog.getByRole("heading", { name: "Delete this batch?" })).toBeVisible();
    await dialog.getByRole("button", { name: "Delete batch" }).click();
    await expectToast(page, "Batch deleted");
    await expect(page.locator("body")).not.toContainText(title);
  });

  test("seeded batch orders page shows summary and buyer table", async ({ page }) => {
    await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
    await page.goto("/dashboard/operator/my-batches");
    const seededTitle = "Rajshahi Himsagar Mango, early harvest";
    await visibleRow(page, seededTitle).getByRole("link", { name: "View orders" }).click();
    await expect(page).toHaveURL(/\/dashboard\/operator\/my-batches\/.+/);
    await expect(page.getByRole("heading", { name: seededTitle })).toBeVisible();
    for (const label of ["Total orders", "Kg sold", "Kg left", "Revenue"]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "Buyers" })).toBeVisible();
    await expect(page.locator("body")).toContainText("orders");
  });
});
