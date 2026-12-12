// Renders the draft résumés in this folder to PDFs beside them, for review.
// Drafts are not offered on the site; approved ones move to resume/roles/.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const css = await fs.readFile(path.join(here, "..", "resume.css"), "utf8");
const files = (await fs.readdir(here)).filter((f) => f.endsWith(".html")).sort();
const browser = await chromium.launch({ headless: true });
try {
  for (const file of files) {
    const source = await fs.readFile(path.join(here, file), "utf8");
    const html = source.replace(/<link rel="stylesheet" href="[^"]*resume\.css">/, `<style>${css}</style>`);
    const output = source.match(/Renders to resume\/drafts\/([^ ]+\.pdf)/)?.[1];
    if (!output) throw new Error(`${file} names no PDF`);
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(here, output), preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false });
    await page.close();
    console.log(output);
  }
} finally {
  await browser.close();
}
