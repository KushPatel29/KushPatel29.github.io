import fs from "node:fs";
import { expect, test } from "@playwright/test";

// The project total comes from the manifest, so adding a project cannot silently break this spec.
const PROJECT_COUNT = JSON.parse(fs.readFileSync(new URL("../portfolio-manifest.json", import.meta.url), "utf8"))
  .projects.length;

const ROLES = [
  "data-analyst",
  "bi-developer",
  "analytics-engineer",
  "data-integration-analyst",
  "data-engineer",
  "business-analyst",
  "financial-analyst",
  "supply-chain-analyst",
  "data-scientist",
];

test("the first screen routes a hiring manager to their role", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1")).toBeVisible();
  const primary = page.locator(".hero .btn-primary");
  await expect(primary).toHaveAttribute("href", "#fit");

  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(ROLES.length);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(".fit-panel:not([hidden])")).toHaveCount(1);
  await expect(page.locator("#fit-data-analyst")).toBeVisible();
});

test("choosing a role shows only that evidence and makes the view shareable", async ({ page }) => {
  await page.goto("/");
  const tab = page.getByRole("tab", { name: /Data Engineer/ });
  await tab.click();

  await expect(tab).toHaveAttribute("aria-selected", "true");
  await expect(page).toHaveURL(/\?role=data-engineer#fit$/);
  await expect(page.locator("#fit-data-engineer")).toBeVisible();
  await expect(page.locator(".fit-panel:not([hidden])")).toHaveCount(1);

  // Arrow keys move between roles, the way a tab list should.
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  const next = page.getByRole("tab", { name: /Business Analyst/ });
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#fit-business-analyst")).toBeVisible();
});

test("an application link opens straight on its role", async ({ page }) => {
  await page.goto("/?utm_source=application&role=financial-analyst#fit");
  await expect(page.getByRole("tab", { name: /Financial Analyst/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#fit-financial-analyst")).toBeVisible();
  await expect(page.locator("#fit-data-analyst")).toBeHidden();

  await page.goto("/#fit-data-scientist");
  await expect(page.locator("#fit-data-scientist")).toBeVisible();
});

test("every role's reading list points at a project on this page", async ({ page }) => {
  await page.goto("/");
  const targets = await page.locator(".fit-start a").evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(targets.length).toBe(ROLES.length * 3);
  for (const href of targets) {
    expect(href.startsWith("#")).toBe(true);
    await expect(page.locator(href)).toHaveCount(1);
  }

  // Following one lands on the card with its section open, even from a
  // collapsed "more projects" disclosure.
  await page.getByRole("tab", { name: /Analytics Engineer/ }).click();
  await page.locator("#fit-analytics-engineer .fit-start a").first().click();
  await expect(page.locator("#p-dbt")).toBeVisible();
});

test("without JavaScript every role is still readable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  for (const role of ROLES) {
    await expect(page.locator(`#fit-${role}`)).toBeVisible();
  }
  await expect(page.locator(".fit-tabs a")).toHaveCount(ROLES.length);
  await context.close();
});

test("project filters remain shareable and only reveal matching work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "AI & ML" }).click();

  await expect(page).toHaveURL(/\?filter=ai#work$/);
  await expect(page.getByRole("button", { name: "AI & ML" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#work-count")).toContainText(new RegExp(`SHOWING [1-9]\\d* / ${PROJECT_COUNT} PROJECTS`));

  const tags = await page.locator(".project:not(.is-filtered-out)").evaluateAll((cards) =>
    cards.map((card) => card.getAttribute("data-tags") || ""),
  );
  expect(tags.length).toBeGreaterThan(0);
  expect(tags.every((value) => value.split(/\s+/).includes("ai"))).toBe(true);
});

test("theme choice persists across a reload", async ({ page }) => {
  await page.goto("/");
  const before = await page.locator("html").getAttribute("data-theme");
  await page.locator("#theme-toggle").click();
  const after = before === "light" ? "dark" : "light";
  await expect(page.locator("html")).toHaveAttribute("data-theme", after);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", after);
});

test("the dashboard lightbox closes and returns keyboard focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.locator(".card-zoom").first();
  await trigger.click();
  await expect(page.locator("#lightbox")).toHaveAttribute("open", "");
  await page.locator("#lightbox-close").click();
  await expect(page.locator("#lightbox")).not.toHaveAttribute("open", "");
  await expect(trigger).toBeFocused();
});

test("the compact menu is a keyboard-operable disclosure", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "mobile navigation contract");
  await page.goto("/");
  const menu = page.locator("#nav-menu");
  await menu.locator("summary").click();
  await expect(menu).toHaveAttribute("open", "");
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(menu.locator("summary")).toBeFocused();
});

test("every resume action downloads a PDF, and each role view offers the one for its role", async ({ page, request }) => {
  await page.goto("/");
  // The five general calls to action, plus the role views whose résumé is the main one.
  const general = page.locator('a[href="assets/Kush-Patel-Resume.pdf"]');
  expect(await general.count()).toBeGreaterThanOrEqual(5);

  const resumeLinks = page.locator('a[href^="assets/Kush-Patel-Resume"]');
  const hrefs = new Set();
  for (let index = 0; index < await resumeLinks.count(); index += 1) {
    const link = resumeLinks.nth(index);
    await expect(link).toHaveAttribute("download", "");
    const href = await link.getAttribute("href");
    expect(href).toMatch(/^assets\/Kush-Patel-Resume(-[A-Z][A-Za-z-]+)?\.pdf$/);
    hrefs.add(href);
  }

  // One résumé button per role view, and each file is a real PDF.
  const panels = page.locator(".fit-panel");
  for (let index = 0; index < await panels.count(); index += 1) {
    await expect(panels.nth(index).locator("a.btn-resume[download]")).toHaveCount(1);
  }
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    expect((await response.body()).subarray(0, 5).toString(), href).toBe("%PDF-");
  }
});

test("three case studies lead the work, and the page grades no one", async ({ page }) => {
  await page.goto("/");
  const manifest = JSON.parse(fs.readFileSync(new URL("../portfolio-manifest.json", import.meta.url), "utf8"));
  const flagshipCards = manifest.projects.filter((p) => p.priority === "flagship").map((p) => p.cardId);

  // The case studies are the manifest's flagships, in the first group, before the archive.
  const caseStudies = await page.locator("#featured .project.flagship").evaluateAll((cards) => cards.map((c) => c.id));
  expect(caseStudies.sort()).toEqual(flagshipCards.sort());
  await expect(page.locator("#more-projects .project")).toHaveCount(PROJECT_COUNT - flagshipCards.length);

  // No self-assigned scores and no headline test totals anywhere on the page.
  await expect(page.locator(".fit-score")).toHaveCount(0);
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/\b\d[\d,]{2,}\s+(?:automated\s+)?tests\b/i);
  expect(text).not.toMatch(/\b\d{1,2}(?:\.\d)?\s*\/\s*10\b/);

  // A filter that matches none of the case studies hides their heading too.
  await page.getByRole("button", { name: "HEALTHCARE" }).click();
  await expect(page.locator("#featured")).toBeHidden();
  await expect(page.locator("#more-projects")).toBeVisible();
});

test("each case study has a captioned tour that plays from one button", async ({ page }) => {
  await page.goto("/#featured");
  const tours = page.locator("#featured .tour");
  await expect(tours).toHaveCount(3);
  for (const tour of await tours.all()) {
    const video = tour.locator("video");
    await expect(video.locator('track[kind="captions"]')).toHaveCount(1);
    await expect(video.locator("source")).toHaveCount(2);
    // A clean poster under one button; the native controls come back on play.
    await expect(video).not.toHaveAttribute("controls", /.*/);
    await expect(tour.locator(".tour-play")).toBeVisible();
  }
  // Posters load only near the case studies, never with the first screen.
  await page.goto("/");
  await expect(page.locator("#featured .tour video").first()).not.toHaveAttribute("poster", /.+/);
  await page.locator("#featured .tour video").first().scrollIntoViewIfNeeded();
  await expect(page.locator("#featured .tour video").first()).toHaveAttribute("poster", /tour-poster\.jpg$/);
  const first = page.locator("#featured .tour").first();
  await first.locator(".tour-play").click();
  await expect(first.locator(".tour-play")).toHaveCount(0);
  await expect(first.locator("video")).toHaveJSProperty("controls", true);
});
