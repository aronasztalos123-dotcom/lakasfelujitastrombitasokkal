# The design concept

## Read this first: the template already has one

The starter ships with a finished concept — **"Munkaterület" (the site)** —
documented at the top of `app/globals.css` and in `.tastemaker/style-lock.md`.

**For a normal build you do not author a new one.** You sample the accent from
the client's logo, swap the photos and the copy, and ship. The concept is what
makes the template good; re-deriving it per client is how you lose two days and
end up somewhere worse.

This document covers the rarer case: a client whose work is different enough in
character that the roofing-and-scaffolding language actively fights it — a
joiner, a decorator, an interior specialist. Then you author a new concept, and
the rest of this file is how.

Doing that is a deliberate decision, not a drift. If you find yourself halfway
through "just adjusting the palette a bit," stop: either commit to a new
concept properly, or go back to a straight accent swap.

---

## Authoring a new one

**Rule: before you choose a single colour, write a paragraph naming the idea.**
It goes at the top of the `@theme` block in `app/globals.css`. If you cannot
write it, you do not have a concept yet.

---

## Where the concept comes from

Not from a palette generator, and not from "what looks good for construction".
From the trade itself — how the work is actually done, what the craftsman
looks at all day, what the before-and-after really is.

Then it has to earn its place by driving real decisions: the surface order, the
divider, the accent, the motif. A name with no consequences is decoration.

---

## The template's own concept, as a worked example

### "Munkaterület" — the shipped default

A trade company is judged on one thing: what the finished work looks like. So
the page is built like a site hoarding — a dark structural frame with the work
pinned to it, and one hi-vis colour that appears only where you are meant to
act. Ink is the structure, the photographs are the argument, flare is the
safety marking. Nothing else gets colour.

What it drove:
- Three surface families (`ink` / `paper` / `surface`) alternating band to band
- A single accent with three depths, because one orange cannot carry ink labels,
  white labels and body text all at once
- **The contact sheet** — five real jobs in the first screen, running off the
  right viewport edge. Proof does not wait for the bottom of the page, and the
  overflow says there is more work than fits.
- **The weight jump** — display at 300, the promise-carrying words at 800,
  inside the same line
- 2px radius everywhere except buttons; rounded reads consumer-app, square
  reads trade

## Worked examples from previous builds

### "Rétegrend" — Molnár István, lakásfelújítás

A renovation runs in a strict layer order: insulation, plasterboard, filler,
paint, floor. You cannot skip a layer. He does the whole stack, so the motif is
a wall cross-section — five bands read outside-in, ending on the finished paint
colour.

What it drove:
- Services in `data/szolgaltatasok.ts` carry a `reteg` field and are ordered by
  the real sequence, so the ordering itself carries information
- Five layer colours as tokens (`--color-reteg-tegla` … `--color-reteg-festes`)
- Surfaces alternate ink ↔ plaster, never two the same in a row
- A `RetegSav` component renders the cross-section
- An inline `feTurbulence` plaster grain — because a perfectly flat digital
  fill is the one texture his trade never produces

### "Chalk-snap" — Zvolenszki Péter, felújítás

The snap of a chalk line is the moment before work starts. Raw ink for the
*before*, cream paper for the *after*, a chalk-line divider between them.

What it drove:
- Two surface families named for the states: `--color-ink*` (raw) and
  `--color-paper*` (finished)
- `ChalkLineDivider` and `BeforeAfterSlider` components
- Accent sampled from the client's own logo (#E86D1F), nudged one step brighter
  so the navbar mark and every CTA read as the same orange rather than two
  near-misses
- 2–3px radii — a chalk line is sharp

### "Brass" — Kozák Dániel

The accent taken from the logo's own brass, in three depths so it can carry ink
text on bright fills and white text on deep fills. Warm charcoal bands pulled
from the logo's backdrop.

What it drove:
- `--color-brass` (fills with ink text), `--color-brass-deep` (fills with white
  text), `--color-brass-ink` (brass as text on white) — three tokens because
  one brass cannot do all three jobs accessibly
- Headlines run light (300) with only the emphasised half bold (700) — that
  weight jump inside one line is the type signature

---

## How to find one

Ask, in order:

1. **What is the sequence of this work?** Roofing: structure → covering →
   flashing. Carpentry: rough → joint → finish. If it has a real order, the
   order can drive section order and colour order.
2. **What is the before/after?** Most trades sell a transformation. Two surface
   families named for the two states.
3. **What material does the client touch all day?** Timber, zinc, brass,
   plaster, chalk, tile. Sample the palette from it — and the texture too.
4. **What is already in their logo?** Cheapest and most effective source for the
   accent. Sample it, then correct it for screen.
5. **What is the one thing they say to every customer?** "Bontás nélkül",
   "egy kézben", "egy hét alatt". Sometimes the concept is the promise.

Any one of these is enough. Two that reinforce each other is better.

---

## Writing the tokens

Once the concept exists, the palette follows. Keep the naming convention — the
starter's components depend on these names:

```
--color-ink*      dark bands
--color-paper*    light bands
--color-*-line    hairlines on that surface
--color-*-muted   secondary text on that surface
--color-accent*   the accent, in the depths each surface needs
```

### The three-depth accent

One accent colour cannot do every job accessibly. You almost always need:

| Token | Role | Carries |
|-------|------|---------|
| `--color-accent` | bright fills, big numerals | **ink** text |
| `--color-accent-deep` | fills that need white text | **white** text |
| `--color-accent-ink` | the accent as text on a light surface | itself, ≥4.5:1 |

Light accents (lime, amber, orange) take ink text on fills. Dark accents (navy,
burgundy, forest) take white. Getting this wrong produces an unreadable primary
button, which is the most visible possible failure.

### Document the contrast

State the ratio in a comment next to any colour used for text, and note which
combinations **fail**, so the next person does not reach for them:

```css
/* ink 12.9:1 on plaster · ink-soft 8.2:1 · cobalt 5.1:1
   ink-muted FAILS on warm — use ink-soft for eyebrows there */
```

Body copy needs 4.5:1. Large display text needs 3:1.

---

## What stays the same across every build

The concept changes everything except these. They are the house style:

- The **mono eyebrow with a leading rule** above every section heading
- **Mono for data, display for statements** — prices, counts, labels, captions,
  addresses and tax numbers are mono; headlines and buttons are display
- **Alternating surface rhythm**, never two dark sections adjacent
- **Four trust stats** under the hero headline
- **Cégadatok visible** in the contact card and footer
- **Sticky mobile CTA** — phone left, quote right
