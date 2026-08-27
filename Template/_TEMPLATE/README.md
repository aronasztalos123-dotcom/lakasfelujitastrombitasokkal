# Demo site template

A finished, designed, animated Next.js site. Per client you change **copy,
photos, logo, accent** — nothing else.

Distilled from `tetoklinika`, `kozakdaniel`, `molnaristvan`, `mateteto`,
`ZvolenszkiPéter` and the rest of this directory, and grounded specifically in
the two you named as references.

---

## Quick start

```bash
cp -r "C:/Website designs/_TEMPLATE/starter" "C:/Website designs/<ugyfel>"
cd "C:/Website designs/<ugyfel>"
cp ../_TEMPLATE/AGENTS.md .
echo "@AGENTS.md" > CLAUDE.md
npm install
npm run dev
```

It runs as a complete site immediately — real photography, real motion, a
working price calculator. Then hand it to Claude Code:

```
Read AGENTS.md, then rebuild this for: <their site URL / scraped details>
```

---

## The four things that change

Everything else is fixed. That is the point.

| # | What | Where |
|---|---|---|
| 1 | **Copy** | `data/kontakt.ts`, `data/szolgaltatasok.ts`, `data/site.ts` + the `HEADLINE` in `components/sections/Hero.tsx` |
| 2 | **Photos** | drop into `/public/munkak/`, list them in `data/galeria.ts` |
| 3 | **Logo** | the inline mark in `components/Navbar.tsx`, or `/public/logo.svg` |
| 4 | **Accent** | the six `--color-flare*` / `--color-steel*` values in `app/globals.css` |

Nothing in `components/` needs editing for a normal build.

---

## The design

**Concept — "Munkaterület" (the site).** A trade company is judged on what the
finished work looks like, so the page is built like a site hoarding: a dark
structural frame with the work pinned to it, and one hi-vis colour that appears
only where you are meant to act. Ink is the structure, the photographs are the
argument, the flare orange is the safety marking.

Two devices carry it:

- **The contact sheet.** Five real jobs sit in the *first screen*, in a strip
  that deliberately runs off the right edge. Proof does not wait for the bottom
  of the page, and the overflow says there is more work than fits.
- **The weight jump.** Display type sits at 300 and only the words carrying the
  promise snap to 800, inside the same line. Write it with asterisks:
  `"Tetőfedés *Zalában*, alapos *kivitelezésben*"`.

**Motion.** Framer Motion, four hero beats and no more: a rule draws itself out
of the town name, the headline arrives word by word, the lede and buttons rise,
the photo strip deals itself in. The scene eases out of a slow push-in and
parallaxes at a different rate to the copy. Down the page, reveals are a single
22px rise; the only scroll-linked element is the rule that draws down the
process steps — because that one carries information. Everything branches on
`prefers-reduced-motion`.

**Type.** Bricolage Grotesque / Public Sans / IBM Plex Mono, all with
`latin-ext` so `ő` and `ű` render in the right face. Mono is for data — prices,
counts, captions, cégadatok. Radius is 2px; the pill is reserved for buttons,
which is what makes a button look like a button here.

Full reasoning in `.tastemaker/style-lock.md`.

---

## What is in the box

```
_TEMPLATE/
  README.md          this file
  AGENTS.md          the standing build brief — copy into each new project
  .tastemaker/       style lock + build log (the design decisions, recorded)
  docs/              workflow, concept, content rules, architecture, calculator, checklist
  starter/           the Next.js project you copy
```

Working out of the box: a photographic hero with parallax and a contact sheet ·
a problem/answer ledger · four alternating service bands with real prices · a
scroll-linked process · a gallery with lightbox · an animated FAQ · a working
árkalkulátor · a zod-validated quote form · JSON-LD, sitemap, robots · a sticky
mobile call bar.

---

## The rules that do not bend

- **Never invent a fact.** No fabricated stats, testimonials, or tax numbers.
  The prospect knows their own business. Missing is fine; fake is fatal.
- **Their photos or no photos.** The shipped images are CC0 placeholders — they
  are not the client's work and must be replaced before anything is sent.
- **Source every price.** The calculator ships with clearly-marked illustrative
  numbers. Replace them with cited figures and delete the warning.
- **Show the cégadatok.** Adószám and cégjegyzékszám are the trust signal here.
- **`--color-flare` is never text on white** (3.33:1). Use `--color-flare-deep`.

---

## Verified, not just written

Built and driven in a browser, not assumed:

- `npm run build` clean — 10 routes, no type errors
- Anti-slop scan passes across 37 files
- Contrast matrix computed for every pairing; the two illegal ones are
  documented in the style lock
- No horizontal overflow at 320 / 375 / 414 / 768 / 1024 / 1280 / 1600 / 1920
- Every tap target ≥44px at 320px
- Calculator math: 100 m² × (1800+2400+4200) = **840 000 Ft**; with a 3 000 Ft/m²
  material price, **1 140 000 Ft**
- Headline line-height 1.02 measured against `tetőfelújítás gyűrű` at 84px — no
  descender clipping
- No console errors

Three real defects were found and fixed during that pass: Tailwind 4 compiling
an arbitrary-value class out of a *commented-out* example and breaking the
build; inline "Árat számolok" links at 18px, under the touch floor; and footer
links at 17px. All three were only visible because the thing was actually run.
