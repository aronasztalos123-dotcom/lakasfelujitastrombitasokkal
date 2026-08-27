# Árkalkulátor

The strongest conversion feature on these sites, and the one competitors never
have. Present in four of the five most recent builds.

It works because the visitor's real question is *"am I in the right ballpark?"*
— and a calculator answers it without them having to phone anyone and feel
sold to. Someone who has spent two minutes moving sliders has invested in the
outcome; the quote button at the bottom converts far better than a cold CTA.

---

## Sourcing — the non-negotiable part

**Do not invent prices.** Use published Hungarian rates and cite them in the
header comment of `data/kalkulator.ts`:

- `joszaki.hu/arak/<szakma>`
- `daibau.hu/arak/<szakma>`

Where the source gives a range, take a value near the middle and adjust for the
client's region. Where the price depends entirely on the product the customer
chooses — tiles, flooring, roof covering — use `ar: "sajat"` and let them type
it in. That is more honest and more accurate than guessing.

Always frame the result as indicative, with the real price following the free
site survey. That framing is what makes the client comfortable publishing
numbers at all — and it is already in the summary panel.

The starter ships a worked example block with clearly-marked illustrative
numbers so the calculator runs out of the box. **Delete it and its warning
before delivery.**

---

## The shape in the starter

Area-driven, which fits most trades:

```
total = Σ over enabled blocks:
          area × Σ(enabled per-unit rates)
        + Σ(extras qty × extra rate)
```

A `Blokk` is one work type — a room, a layer, a trade. It has:

- a surface area the visitor enters
- `tetelek` — line items priced per m². Non-toggleable ones always count;
  toggleable ones have `alapbolBe` as their default
- `kiegeszitok` — one-off extras priced per piece, not multiplied by area
- `alapbolBe` on the block itself, so the visitor picks which work they need

Verified: 50 m² × (2000 + 1500) = 175 000 Ft; toggling the 1500 item off gives
100 000 Ft; adding one 15 000 Ft extra gives 190 000 Ft.

---

## Other shapes

Your existing builds use four panel types. `kozakdaniel` has all of them behind
tabs; most sites need one or two.

| Panel | When | Input |
|-------|------|-------|
| **Area** | painting, tiling, roofing, insulation | m² × rates |
| **Level** | packages — bronze/silver/gold, or basic/full renovation | tier × area |
| **Hourly** | repairs, maintenance, call-outs | hours × rate + call-out |
| **Itemised** | joinery, bespoke work | per-piece list |

If the trade does not fit the area model, replace the panel. Keep the summary
card and the disclaimer either way — they are what make the number safe to
publish.

For multiple panels, add a tab switcher (see
`kozakdaniel/components/kalkulator/KalkulatorTabs.tsx`).

---

## Design rules

- **The total is always visible.** Sticky summary card on desktop, and it must
  not require scrolling on mobile.
- **Never show a bare number with no context.** Always with "tájékoztató
  becslés" and the survey caveat.
- **Round the output.** `175 000 Ft`, never `174 850 Ft` — false precision
  undermines the disclaimer you just wrote.
- **Default the common case on.** The visitor should see a plausible number
  before touching anything, so they understand what the tool does.
- **Explain each input.** `sugo` on a line item is where you tell them how to
  measure. A visitor who cannot answer "what is your wall area?" abandons.
- **End on the CTA.** The summary card's button goes to
  `/kapcsolat#ajanlatkeres`. Ideally carry the calculation into the form message
  — that is a worthwhile upgrade the starter does not yet do.

---

## Worth stealing from the existing builds

- `AnimatedAmount.tsx` (kozakdaniel) — counts the total up rather than snapping.
  Small touch, makes the tool feel responsive.
- `Toggle.tsx` — a proper switch instead of a raw checkbox.
- `NumberField.tsx` — stepper buttons, which matter a lot on mobile.
- `RetegSav.tsx` (molnaristvan) — the calculator blocks double as the design
  motif, so the tool teaches the concept while it prices the job. That is the
  best version of this feature I found.
