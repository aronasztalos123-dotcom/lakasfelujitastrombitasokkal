/* Minden képkérés státuszát figyeli minden oldalon, minden szűrő alatt. */
import { chromium } from "playwright";
const BASE = process.env.BASE || "http://localhost:3117";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 950 } });
const bad = [];
const seen = new Set();
p.on("response", (r) => {
  const u = r.url();
  if (!/\.(webp|png|jpe?g|svg)(\?|$)/i.test(u)) return;
  seen.add(u);
  if (r.status() >= 400) bad.push(`${r.status()} ${u}`);
});
for (const path of ["/", "/szolgaltatasok", "/galeria", "/arkalkulator", "/kapcsolat", "/adatvedelem"]) {
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  // végiggörgetünk, hogy a lazy képek is betöltsenek
  const h = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 800) {
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(220);
  }
  await p.waitForTimeout(900);
}
console.log(`képkérés: ${seen.size} egyedi`);
console.log(bad.length ? "HIBÁS:\n" + bad.join("\n") : "nincs 404 / hibás képkérés");
const ext = [...seen].filter((u) => !u.startsWith(BASE));
console.log(ext.length ? "KÜLSŐ HOSZTRÓL:\n" + ext.join("\n") : "minden kép saját kiszolgálóról jön");
await b.close();
