/* Scroll-and-capture. A fullPage screenshot never fires the whileInView
   reveals, so the bottom two thirds of the page come back blank. This walks
   the page a viewport at a time, letting each reveal run before it shoots. */
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE || "http://localhost:3111";
const path = process.env.PAGE_PATH || "/";
const name = process.env.PAGE_NAME || "home";
const W = Number(process.env.VW || 1440);
const H = Number(process.env.VH || 900);

fs.mkdirSync("shots", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(BASE + path, { waitUntil: "networkidle" });
await page.waitForTimeout(1600);

const total = await page.evaluate(() => document.body.scrollHeight);
const step = Math.round(H * 0.9);
let i = 0;
for (let y = 0; y < total; y += step) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(1100);
  await page.screenshot({ path: `shots/${name}-${String(i).padStart(2, "0")}.png` });
  i++;
  if (i > 20) break;
}
await browser.close();
console.log(`${name}: ${i} frames, page height ${total}`);
