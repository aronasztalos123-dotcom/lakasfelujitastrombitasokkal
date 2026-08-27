import { chromium } from "playwright";
const b = await chromium.launch();
for (const [w,h] of [[375,780],[1440,900]]) {
  const p = await b.newPage({ viewport:{width:w,height:h} });
  await p.goto("http://localhost:3117/", { waitUntil:"networkidle" });
  for (const t of [500, 1500, 3000]) {
    await p.waitForTimeout(t === 500 ? 500 : 1000);
    const v = await p.locator("text=/saját munkafotó/").locator("xpath=preceding-sibling::p[1]").innerText().catch(()=>"?");
    console.log(`${w}x${h} @${t}ms -> ${JSON.stringify(v)}`);
  }
  await p.close();
}
await b.close();
