import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { ACCOUNTS, createBatchViaForm, login, uniq } from "./helpers";

const isMobile = (testInfo: TestInfo) => testInfo.project.name === "mobile";

/** On mobile the toolbar filters live in a bottom-sheet drawer. */
async function openFilters(page: Page, testInfo: TestInfo) {
  if (!isMobile(testInfo)) return;
  await page.getByRole("button", { name: /Filters/ }).click();
  await expect(page.getByText("Narrow the harvests by category, district or harvest date.")).toBeVisible();
}

function toolbarSelect(page: Page, testInfo: TestInfo, kind: "category" | "sort") {
  return page.locator(`#${isMobile(testInfo) ? "mobile" : "desktop"}-${kind}`);
}

async function cardTitles(page: Page): Promise<string[]> {
  return page.getByRole("heading", { level: 3 }).allTextContents();
}

test.describe("public pages", () => {
  test("home shows hero, CTA links and six batch cards", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /Book the harvest before/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Browse harvests/ }).first()).toHaveAttribute("href", "/batches");
    await expect(page.getByRole("link", { name: "Sell your harvest", exact: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /View details/ })).toHaveCount(6);
  });

  test("batches search for mango updates URL and results", async ({ page }) => {
    await page.goto("/batches");
    await page.getByLabel("Search by batch or crop").fill("mango");
    await expect(page).toHaveURL(/[?&]search=mango/);
    await expect(page.getByRole("link", { name: /View details/ })).not.toHaveCount(0);
    // Search matches crop names too (e.g. "Langra Mango"), not only titles.
    const cards = await page.locator("article").allTextContents();
    expect(cards.length).toBeGreaterThan(0);
    for (const text of cards) expect(text.toLowerCase()).toContain("mango");
  });

  test("batches category filter and price sort", async ({ page }, testInfo) => {
    await page.goto("/batches");
    await openFilters(page, testInfo);
    await toolbarSelect(page, testInfo, "category").selectOption("Rice & Grain");
    await expect(page).toHaveURL(/category=Rice\+%26\+Grain|category=Rice+%26+Grain/);

    await toolbarSelect(page, testInfo, "sort").selectOption("price-asc");
    await expect(page).toHaveURL(/sort=price-asc/);
    // On mobile the open drawer makes the background aria-hidden; close it via "Show results".
    if (isMobile(testInfo)) {
      await page.getByRole("button", { name: "Show results" }).click();
    }
    await expect(page.getByText(/Sorted by price: low to high/)).toBeVisible();
    await expect(page.getByRole("link", { name: /View details/ })).not.toHaveCount(0);
    let articles = await page.locator("article").allTextContents();
    expect(articles.length).toBeGreaterThan(0);
    for (const text of articles) expect(text).toContain("Rice & Grain");
    articles = await page.locator("article").allTextContents();
    const prices = articles.map((text) => {
      const match = text.match(/৳([\d,]+)/);
      return match ? Number(match[1]!.replace(/,/g, "")) : NaN;
    });
    expect(prices.every((p) => Number.isFinite(p))).toBe(true);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test("batches pagination moves to the next page (9 per page)", async ({ page }) => {
    await page.goto("/batches");
    await expect(page.getByRole("link", { name: /View details/ })).toHaveCount(9);
    // The seed has exactly 9 open batches, so create one more open batch via the
    // operator UI when there is no second page yet.
    if ((await page.getByRole("link", { name: "Next page" }).count()) === 0) {
      await login(page, ACCOUNTS.operator.email, ACCOUNTS.operator.password);
      await createBatchViaForm(page, {
        title: `E2E Pagination Batch ${uniq()}`,
        crop: "Ashwina Mango",
        harvestInDays: 45,
      });
      await page.goto("/batches");
    }

    const firstTitlePage1 = (await cardTitles(page))[0];
    await page.getByRole("link", { name: "Next page" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(page.getByText(/Page 2 of/)).toBeVisible();
    const titlesPage2 = await cardTitles(page);
    expect(titlesPage2.length).toBeGreaterThan(0);
    expect(titlesPage2.length).toBeLessThan(9);
    expect(titlesPage2[0]).not.toEqual(firstTitlePage1);
  });

  test("reload keeps search and filter state", async ({ page }, testInfo) => {
    await page.goto("/batches");
    await page.getByLabel("Search by batch or crop").fill("mango");
    await expect(page).toHaveURL(/search=mango/);
    await openFilters(page, testInfo);
    await toolbarSelect(page, testInfo, "category").selectOption("Fruit");
    await expect(page).toHaveURL(/category=Fruit/);
    await toolbarSelect(page, testInfo, "sort").selectOption("price-desc");
    await expect(page).toHaveURL(/sort=price-desc/);
    if (isMobile(testInfo)) {
      await page.getByRole("button", { name: "Show results" }).click();
    }

    await page.reload();
    await expect(page).toHaveURL(/search=mango/);
    await expect(page).toHaveURL(/category=Fruit/);
    await expect(page).toHaveURL(/sort=price-desc/);
    await expect(page.getByLabel("Search by batch or crop")).toHaveValue("mango");
    // After reload the mobile drawer is closed (its selects unmounted), so read the
    // desktop selects, which are always in the DOM and synced from the URL.
    await expect(page.locator("#desktop-category")).toHaveValue("Fruit");
    await expect(page.locator("#desktop-sort")).toHaveValue("price-desc");
    const cards = await page.locator("article").allTextContents();
    expect(cards.length).toBeGreaterThan(0);
    for (const text of cards) expect(text.toLowerCase()).toContain("mango");
  });

  test("empty search shows the empty state", async ({ page }) => {
    await page.goto("/batches");
    await page.getByLabel("Search by batch or crop").fill("zz-no-such-crop-xyz");
    await expect(page.getByRole("heading", { name: /No harvest matches/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Clear search and filters" })).toBeVisible();
  });

  test("unknown batch id shows the 404 page", async ({ page }) => {
    await page.goto("/batches/this-batch-does-not-exist");
    await expect(page.getByRole("heading", { name: /hasn’t been planted/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to home/ })).toHaveAttribute("href", "/");
  });

  // APP BUG: src/app/(public)/batches/[id]/page.tsx renders the 404 UI for a bad id but with HTTP 200 (soft-404); /nope correctly returns 404.
  test("unknown batch id returns a real 404 HTTP status", async ({ page }) => {
    test.fixme(true, "soft-404: bad batch id returns HTTP 200 instead of 404");
    const response = await page.goto("/batches/this-batch-does-not-exist");
    expect(response?.status()).toBe(404);
  });

  test("unknown route shows the 404 page", async ({ page }) => {
    await page.goto("/nope");
    await expect(page.getByRole("heading", { name: /hasn’t been planted/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to home/ })).toHaveAttribute("href", "/");
  });

  test("about page loads", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1, name: /shorter road from field to kitchen/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Questions people ask" })).toBeVisible();
  });

  test("navbar highlights the active link", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "desktop navbar is hidden on mobile; covered by the hamburger test");
    const nav = page.getByRole("navigation", { name: "Main" });
    await page.goto("/batches");
    await expect(nav.getByRole("link", { name: "Harvest batches" })).toHaveAttribute("aria-current", "page");
    await page.goto("/about");
    await expect(nav.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Harvest batches" })).not.toHaveAttribute("aria-current", "page");
  });

  test("mobile hamburger menu opens and navigates", async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo), "hamburger button is hidden on desktop");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const sheet = page.getByRole("navigation", { name: "Mobile" });
    await expect(sheet.getByRole("link", { name: "Harvest batches" })).toBeVisible();
    await sheet.getByRole("link", { name: "Harvest batches" }).click();
    await expect(page).toHaveURL(/\/batches$/);
    await expect(page.getByRole("heading", { level: 1, name: "Harvest batches" })).toBeVisible();
  });
});
