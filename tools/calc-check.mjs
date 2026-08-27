/* Végigviszünk egy valódi forgatókönyvet a kalkulátoron, és összevetjük a
   kézzel kiszámolt összeggel. Egy árkalkulátor, ami rosszul számol, rosszabb,
   mint amelyik nincs is. */
import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3117";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto(BASE + "/arkalkulator", { waitUntil: "networkidle" });

// 01 Bontás 25 m² · 02 Burkolás 25 m² · 03 Festés 30 m², 04 kikapcsolva
const inputs = p.locator('input[type="number"][id$="-terulet"]');
const n = await inputs.count();
console.log("terület-mezők:", n);
await inputs.nth(0).fill("25");
await inputs.nth(1).fill("25");
await inputs.nth(2).fill("30");
await p.waitForTimeout(400);

const shown = (await p.locator("aside p.font-display").first().innerText()).trim();

const varhato =
  25 * (4200 + 2800) + // bontás + aljzatkiegyenlítés (falkaparás alapból ki)
  25 * (10500 + 10000) + // lap + vízszigetelés (anyagár 0, nincs beírva)
  30 * (3100 + 600); // glettelés+festés + mélyalapozás (festékár alapból ki)

console.log("kalkulátor:", shown);
console.log("kézzel    :", varhato.toLocaleString("hu-HU") + " Ft");

// anyagár beírása a burkolásnál: +6 000 Ft/m² × 25
const sajat = p.locator('input[type="number"]:not([id$="-terulet"])');
console.log("egyéb szám-mezők:", await sajat.count());

await b.close();
