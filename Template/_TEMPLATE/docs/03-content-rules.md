# Content rules

Why the structure converts, for this specific market and this specific
context — the visitor did not search for this company, they were sent a link.

---

## The visitor

A homeowner or small-business owner, 35–65, usually on a phone, comparing two
or three contractors. They are not evaluating web design. They want four
answers, fast:

1. Do these people actually do the thing I need?
2. Are they real, or will they take a deposit and vanish?
3. Roughly what will it cost?
4. How do I reach a human?

Every section exists to answer one of those. A section that answers none gets cut.

---

## Never invent a fact

The hardest rule and the most important one.

No fabricated statistics, testimonials, client counts, certifications, tax
numbers, or years in business. The prospect knows their own business — a
made-up "500+ elégedett ügyfél" or a wrong adószám is spotted immediately, and
the whole demo becomes untrustworthy along with it.

Missing is fine. Fake is fatal.

Where a slot has no verified content: drop the slot, or mark it
`// TODO(ügyfél): megerősíteni` so it becomes a question on the call. Those TODOs
are useful — they give Aron a concrete reason to phone.

---

## Phone first

Phone number in the topbar, navbar, hero, contact page, footer, and the sticky
mobile bar. Always a `tel:` link, always without spaces in the href.

This demographic calls. A form is a delay and a risk — they cannot tell whether
it went anywhere.

The starter ships a quote form **and** the phone, which is the right
combination: the form captures people who are browsing at 22:00, the phone
captures everyone else. But the form must never fail silently — see
`app/api/ajanlatkeres/route.ts`, which returns 503 until an email key is
configured so the UI can show a "call us instead" fallback. A silently dropped
enquiry is a lost customer.

---

## Cégadatok are a trust signal

Company name, székhely, adószám and cégjegyzékszám, displayed in the contact
card and the footer.

Hungarian construction has a well-earned trust problem. A visible adószám says
the company is registered and checkable, and a suspicious visitor *will* check
it. Hiding it reads as having something to hide. This is close to free and it is
one of the strongest signals on the page.

---

## Show a price

At least one real `-tól` figure, plus the calculator.

Nearly every competitor writes "egyedi árajánlat alapján". The visitor's actual
question is "am I in the right ballpark, or is this double my budget?" A range
answers it and earns the call. No range and they phone someone else first.

`-tól` protects the contractor — it is an entry price, not a quote. Pair it with
an honest caveat naming what moves the number.

---

## Four trust stats

Founded year, guarantee length, free survey, quote turnaround. Directly under
the hero headline.

They work because each is falsifiable. "Több éves tapasztalat" is noise;
"2004 óta" is a fact. Guarantee and turnaround are what move someone who is
actively comparing contractors.

Three real ones beat four with a padded fourth.

---

## Name the counties

`kontakt.megyek`, rendered in the strip under the hero.

People search "tetőfedő Zala megye". Naming the megyék matches how the visitor
thinks about coverage and answers "will they even come out to me" without a
phone call. It also feeds `areaServed` in the JSON-LD.

---

## Their photos or no photos

Never stock. A trade company's own work photos — even badly lit phone photos —
beat professional stock every time, because the visitor is judging the *work*.
Stock reads instantly as "this company has nothing to show".

For a demo it matters twice: seeing their own jobs in the mockup is the moment
the prospect recognises their business.

Sources, in order: their website → Facebook → Google Business profile.

Before/after pairs are the single most persuasive thing in the gallery. If they
have them, give them their own category and put them first.

---

## Depth signals competence

The service grid says what they sell. The process steps say they have done it
often enough to have a process — survey, quote, execution, handover with a
guarantee document. For a buyer worried about being left with a half-finished
job, a defined sequence with a defined end is the reassurance.

This is also what stops the demo reading as a landing-page template, which
matters because Aron is selling the site itself.

---

## Specificity beats adjectives

Every claim carries a number, a place, a material, or a timeframe.

| Weak | Strong |
|------|--------|
| Gyors kivitelezés | Egy átlagos családi ház teteje 3–5 nap |
| Kiváló minőségű anyagok | Osztrák alapanyagok, Lindab és Creaton |
| Nagy tapasztalat | 2004 óta, több mint 400 tető |
| Kedvező árak | 13 000 Ft-tól/m² |
| Országos lefedettség | Zala · Vas · Veszprém · Somogy megye |

If you cannot make a claim specific because you lack the fact, cut the claim.

---

## Banned copy

Appears on every competitor's site and signals nothing:

- "Bízza ránk!"
- "Minőség, amire számíthat"
- "Több éves szakmai tapasztalat"
- "Ügyfeleink elégedettsége a legfontosabb"
- "Az Ön igényeire szabva"
- "Professzionális megoldások"
- "Miért minket válasszon?" over generic bullets
- Any invented testimonial or client count

Also avoid the AI tells: "Nem csak X — hanem Y", triads of abstract nouns, and
opening with a rhetorical question the reader did not ask.

---

## Hungarian specifics

- **latin-ext subset is mandatory** on every font. `ő` (U+0151) and `ű` (U+0171)
  are not in the plain `latin` subset; omit it and they silently fall back to a
  different face mid-word. This is the most common bug in these builds.
- Thousands separator is a space: `175 000 Ft`. `lib/cn.ts` exports `ft()`.
- Support programmes (Otthonfelújítási program, CSOK, pályázat) are a large
  motivator where the trade qualifies — name them in the topbar promo and an FAQ
  answer. Only if the client actually handles the paperwork.
