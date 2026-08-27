import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE || "http://localhost:3111";
const OUT = "shots";
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["home", "/"],
  ["szolgaltatasok", "/szolgaltatasok"],
  ["galeria", "/galeria"],
  ["arkalkulator", "/arkalkulator"],
  ["kapcsolat", "/kapcsolat"],
];

const VIEWPORTS = [
  ["desktop", 1440, 900],
  ["mobile", 375, 780],
];

const browser = await chromium.launch();
const problems = [];

for (const [vname, w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`[console ${vname}] ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`[pageerror ${vname}] ${e.message}`));

  for (const [name, path] of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (res.status() !== 200) problems.push(`[status] ${path} -> ${res.status()}`);
    await page.waitForTimeout(1400);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${vname}-${name}.png`, fullPage: false });
    if (vname === "desktop") {
      await page.screenshot({ path: `${OUT}/full-${name}.png`, fullPage: true });
    }

    // horizontal overflow check
    const over = await page.evaluate(() => {
      const d = document.documentElement;
      return { scroll: d.scrollWidth, client: d.clientWidth };
    });
    if (over.scroll > over.client + 1)
      problems.push(`[overflow ${vname}] ${path} scrollWidth=${over.scroll} client=${over.client}`);

    // tap targets under 44px on mobile
    if (vname === "mobile") {
      const small = await page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll("a[href], button, input, select")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          if (r.height < 44)
            out.push(
              `${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 28)}" h=${Math.round(r.height)}`,
            );
        }
        return [...new Set(out)];
      });
      if (small.length) problems.push(`[tap ${path}] ` + small.join(" | "));
    }
  }
  await ctx.close();
}

// narrow viewport overflow sweep
const ctx = await browser.newContext();
const p = await ctx.newPage();
for (const w of [320, 375, 414, 768, 1024, 1280, 1600, 1920]) {
  await p.setViewportSize({ width: w, height: 800 });
  for (const [, path] of PAGES) {
    await p.goto(BASE + path, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(500);
    const o = await p.evaluate(() => ({
      s: document.documentElement.scrollWidth,
      c: document.documentElement.clientWidth,
    }));
    if (o.s > o.c + 1) problems.push(`[overflow ${w}px] ${path} ${o.s} > ${o.c}`);
  }
}
await browser.close();

console.log(problems.length ? problems.join("\n") : "NO PROBLEMS FOUND");
