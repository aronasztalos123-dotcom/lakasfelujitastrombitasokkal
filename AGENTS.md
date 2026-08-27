> **Ez a projekt már nem a sablon koncepcióján fut.**
>
> A „Munkaterület" (építkezési paravány, hi-vis narancs) kültéri szakmákra
> szabott. Ez egy belsős lakásfelújító, ezért — ahogy a lenti *„When a new
> concept IS warranted"* szakasz elő is írja — saját koncepciót kapott:
> **„Kiosztás"**, türkiz akcentussal és Archivo display-jel.
>
> Mielőtt bármit hozzáérsz a vizuálhoz, olvasd el a `.tastemaker/style-lock.md`
> fájlt ebben a mappában — nem a `_TEMPLATE`-ét. A `data/galeria.ts`-t gép írja,
> a `tools/build_galeria.py` a forrása. A `tools/README.md` sorolja fel az
> ellenőrző szkripteket.

---

# Build brief — demo site

Copy into the new project root as `AGENTS.md`, with a `CLAUDE.md` containing
just `@AGENTS.md`.

You are re-skinning a **finished, designed site** for a Hungarian trade or
construction company. The design is done and locked. Your job is content.

**Do not redesign.** Do not add sections, swap the type scale, introduce a
second accent, round the corners, or reach for a card grid. The structure,
motion and palette were decided deliberately and are recorded in
`../_TEMPLATE/.tastemaker/style-lock.md`. Read it before you touch anything
visual.

---

## What you change

1. **`data/kontakt.ts`** — facts, four trust stats, the three risks, the three
   answers. Every value traces to their site, their Facebook page, or the
   cégjegyzék.
2. **`data/site.ts`** — domain, SEO, nav, `schemaType`.
3. **`data/szolgaltatasok.ts`** — 4 services (each needs a photo and three
   concrete points), the process, 6–8 FAQ entries.
4. **`data/galeria.ts`** — their photos. Mark five `kiemelt: true` for the hero
   contact sheet.
5. **`data/kalkulator.ts`** — sourced prices. Delete the illustrative block and
   its warning.
6. **`components/sections/Hero.tsx`** — `HEADLINE` and `HERO_PHOTO`, the two
   constants at the top. Nothing else in that file.
7. **`components/Navbar.tsx`** — the inline logo mark.
8. **`app/globals.css`** — the six `--color-flare*` / `--color-steel*` values,
   sampled from their logo.

That is the whole job.

---

## Rules

### Never invent a fact
No fabricated statistics, testimonials, client counts, certifications, tax
numbers, or years in business. Missing is fine; fake is fatal — the prospect
knows their own business and spots it in seconds. Mark gaps
`// TODO(ügyfél): megerősíteni` so they become questions on the call.

### Their photos or no photos
Never stock. Hotlink from their site or Facebook, or drop files into
`/public/munkak/`. **The shipped photos are CC0 placeholders and must be
replaced.** Leave `src` undefined while collecting — `Figure` renders a
labelled placeholder that doubles as the list of what to ask for.

### Source every price
Published rates only (`joszaki.hu/arak/…`, `daibau.hu/arak/…`), cited in the
header of `data/kalkulator.ts`. Frame every figure as indicative, with the real
price following the free survey.

### Recolouring the accent
Sample from their logo, then respect the three-depth contract:
- `--color-flare` fills carry **ink** labels — verify ≥4.5:1 against `#12100E`
- `--color-flare-deep` fills carry **white**, and is the accent-as-text colour
  on light surfaces — verify ≥4.5:1 against `#FFFFFF`
- `--color-flare` is **never** text on white

Run `check_contrast.py --matrix` and update the style lock if you change any
value. An unreadable primary button is the most visible possible failure.

### Hungarian
`subsets: ["latin","latin-ext"]` on every font — `ő` and `ű` are outside the
plain latin subset and will silently fall back mid-word. Real accented copy.
`tel:` hrefs without spaces; the displayed number formatted.

### Headline
4–7 words. Asterisks mark the run that snaps from 300 to 800. The display size
is capped and a longer line will stack — cut the headline rather than let the
type carry it.

---

## Anti-patterns

- A headline naming a category ("Professzionális szolgáltatások") instead of the
  trade and the place
- "Bízza ránk!", "Minőség, amire számíthat", "Több éves tapasztalat"
- Stock photography of hard hats and blueprints
- Turning the service bands into a 3-up icon card grid
- A second accent colour, or a second icon family alongside lucide-react
- Invented testimonials
- Lorem ipsum. If content is missing, cut the section.

---

## When a new concept IS warranted

The template's concept ("Munkaterület") suits roofing, construction and outdoor
trades. A client whose work is genuinely different in character — a joiner, a
painter, an interior specialist — deserves its own concept rather than a hex
swap. `docs/02-design-concept.md` covers how to author one. That is a bigger
job than a normal build; do it deliberately, not by drift.

---

## Definition of done

`npm run build` passes · every route 200 · no console errors · no horizontal
scroll at 320px · every tap target ≥44px · `ő`/`ű` render correctly · the
calculator's illustrative prices are gone · every item in
`docs/06-launch-checklist.md` is ticked.
