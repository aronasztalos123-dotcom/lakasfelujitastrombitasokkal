import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 375, height: 780 } });
for (const path of ["/arkalkulator", "/kapcsolat"]) {
  await p.goto("http://localhost:3117" + path, { waitUntil: "networkidle" });
  const r = await p.evaluate(() => {
    const out = [];
    for (const i of document.querySelectorAll('input[type="checkbox"]')) {
      const lab = i.closest("label");
      const rr = (lab || i).getBoundingClientRect();
      out.push(`${lab ? "label" : "BARE INPUT"} h=${Math.round(rr.height)} :: ${((lab||i).textContent||"").trim().slice(0,40)}`);
    }
    return [...new Set(out)];
  });
  console.log(path, "\n  " + r.join("\n  "));
}
await b.close();
