import { expect, type Page } from "@playwright/test";

export const ACCOUNTS = {
  admin: { email: "admin@krishihaat.com", password: "Admin@123" },
  operator: { email: "operator@krishihaat.com", password: "Operator@123" },
  operator2: { email: "operator2@krishihaat.com", password: "Operator@123" },
  operator3: { email: "operator3@krishihaat.com", password: "Operator@123" },
  buyer: { email: "user@krishihaat.com", password: "User@1234" },
  buyer2: { email: "user2@krishihaat.com", password: "User@1234" },
} as const;

export const uniq = () => `${Date.now()}${Math.floor(Math.random() * 1000)}`;

/**
 * Log in through the real /login form. Optionally start from a ?redirect= target.
 * Retries the submit a few times: rapid successive logins can be rate-limited by
 * Better Auth, which the app surfaces as "Email or password is incorrect" even for
 * correct credentials; waiting out the window and resubmitting then succeeds.
 */
let lastSignInAt = 0;

export async function login(page: Page, email: string, password: string, redirectPath?: string) {
  await page.goto(redirectPath ? `/login?redirect=${encodeURIComponent(redirectPath)}` : "/login");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  const submit = page.getByRole("button", { name: "Log in", exact: true });
  for (let attempt = 0; attempt < 3; attempt++) {
    // Better Auth allows 3 sign-ins per 10s per IP; pace submits and back off on 429s
    // (which the app surfaces as "Email or password is incorrect") so retries land in a fresh window.
    const sinceLast = Date.now() - lastSignInAt;
    if (sinceLast < 3_600) await page.waitForTimeout(3_600 - sinceLast);
    lastSignInAt = Date.now();
    await submit.click();
    const outcome = await Promise.race([
      page
        .waitForURL((url) => !url.pathname.startsWith("/login"), { waitUntil: "commit", timeout: 8_000 })
        .then(() => "url" as const)
        .catch(() => "timeout" as const),
      page
        .getByRole("alert")
        .filter({ hasText: "Email or password is incorrect" })
        .first()
        .waitFor({ state: "visible", timeout: 8_000 })
        .then(() => "alert" as const)
        .catch(() => "timeout" as const),
    ]);
    if (outcome === "url") return;
    if (outcome === "alert") {
      await page.waitForTimeout(5_000);
      continue;
    }
    if (!page.url().includes("/login")) return;
  }
  await page.waitForURL((url) => !url.pathname.startsWith("/login"), { waitUntil: "commit", timeout: 5_000 });
}

/** Log out via the navbar avatar ("Account menu") dropdown. Assumes a public page with the navbar. */
export async function logoutFromAvatarMenu(page: Page) {
  await page.getByRole("button", { name: "Account menu" }).click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await page.waitForURL((url) => url.pathname === "/");
}

/** Pick an option in a Base UI select (trigger matched by id, option by role/text). */
export async function selectBaseOption(page: Page, triggerSelector: string, optionName: string) {
  await page.locator(triggerSelector).click();
  await page.getByRole("option", { name: optionName, exact: true }).click();
}

export function futureDate(daysAhead: number) {
  const d = new Date(Date.now() + daysAhead * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export async function expectToast(page: Page, text: string | RegExp) {
  await expect(page.getByText(text).first()).toBeVisible();
}

/** The visible table row (desktop) or card <li> (mobile) containing text. */
export function visibleRow(page: Page, text: string) {
  return page.locator("tr:visible, li:visible").filter({ hasText: text }).first();
}

/** Open a batch detail page from /batches by finding its card title. */
export async function openBatchDetail(page: Page, titlePart: string) {
  await page.goto("/batches");
  const card = page.locator("article").filter({ hasText: titlePart }).first();
  await expect(card).toBeVisible();
  await card.getByRole("link", { name: /View details/ }).click();
  await page.waitForURL((url) => url.pathname.startsWith("/batches/"));
}

export type CreateBatchOptions = {
  title: string;
  crop: string;
  district?: string;
  pricePerKg?: number;
  totalKg?: number;
  minOrderKg?: number;
  deliveryCharge?: number;
  harvestInDays?: number;
  description?: string;
};

/**
 * Create a batch through the real Add-batch form (assumes a verified operator
 * is already logged in). Ends on My batches with the new title listed.
 */
export async function createBatchViaForm(page: Page, opts: CreateBatchOptions) {
  await page.goto("/dashboard/operator/add-batch");
  await expect(page.getByRole("button", { name: "Publish batch" })).toBeVisible();

  await selectBaseOption(page, "#batch-crop", opts.crop);
  await page.getByLabel("Title", { exact: true }).fill(opts.title);
  await page
    .getByLabel("Description", { exact: true })
    .fill(opts.description ?? "E2E test batch: tree-ripened, hand-picked and packed the same day in ventilated crates.");
  await page.getByLabel("Image URL").fill("https://picsum.photos/600/400");
  await selectBaseOption(page, "#batch-district", opts.district ?? "Rajshahi");
  await page.getByLabel("Harvest date").fill(futureDate(opts.harvestInDays ?? 45));
  await page.getByLabel("Total kg").fill(String(opts.totalKg ?? 500));
  await page.getByLabel(/Price per kg/).fill(String(opts.pricePerKg ?? 130));
  await page.getByLabel(/Minimum order/).fill(String(opts.minOrderKg ?? 5));
  await page.getByLabel(/Delivery charge/).fill(String(opts.deliveryCharge ?? 150));

  await page.getByRole("button", { name: "Publish batch" }).click();
  await page.waitForURL((url) => url.pathname === "/dashboard/operator/my-batches");
  await expectToast(page, "Batch published");
  await expect(page.locator("body")).toContainText(opts.title);
}
