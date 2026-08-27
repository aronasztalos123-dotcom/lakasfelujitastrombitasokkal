# Style lock — AronDigital demo-site template

Established 2026-08-26. Every site built from `starter/` inherits this unless
the client's own brand overrides the accent. Do not re-derive it.

## Design concept — "Munkaterület" (the site)

A trade company is judged on one thing: what the finished work looks like. The
page is built like a site hoarding — a dark structural frame with the work
pinned to it, and one hi-vis colour that appears only where you are meant to
act. Ink is the structure, the photographs are the argument, flare is the
safety marking. Nothing else gets colour.

Two devices carry it:
- **the contact sheet** — five real jobs in the FIRST screen, running off the
  right edge, because proof should not wait for the bottom of the page;
- **the weight jump** — display type sits at 300 and only the words carrying
  the promise snap to 800, inside the same line.

## Structure

- Macrostructure: **6 · Gallery Grid** (the work is the pitch) with **1 · Feature Stack** bands for services
- Nav **N2** balanced product bar, transparent over hero → frosts on scroll
- Hero **H3** photographic fold, left-bias, one glass metric plate
- Features **F1** alternating bands · Process **F4** numbered sequence
- Proof **P4** stat strip (in hero) + gallery grid
- CTA **C2** statement + action · **C4** sticky mobile bar
- Footer **Ft1** masthead + oversized hollow wordmark
- Section heads **S4** stacked eyebrow, three variants (mark / rule / index) so
  the same pill does not repeat down the page

Narrative arc: hook → problem → solution → how-it-works → proof → close.

Separation mechanism: **alternating surface tint** (ink / surface / paper),
never two darks adjacent. Section padding `clamp(88px,11vw,152px)`, pivotal
sections `clamp(112px,15vw,208px)`.

## Color contract

Verified with `check_contrast.py --matrix`. Record any new pairing here before
shipping it.

| Token | Hex | Role |
|---|---|---|
| ink | `#12100E` | dark bands |
| ink-raised | `#1C1917` | raised dark |
| ink-line | `rgba(255,255,255,.12)` | hairline on dark |
| paper | `#FFFFFF` | default surface |
| surface | `#F4F2EF` | tinted band |
| line | `#E4DFD8` | hairline on light |
| text | `#1A1714` | body on light |
| slate | `#57514A` | secondary on light |
| mist | `#A9A19A` | secondary on dark |
| flare | `#F25C05` | fills carrying INK labels |
| flare-bright | `#FF7A2B` | hover for those fills |
| flare-deep | `#A83D00` | fills carrying WHITE labels; accent-as-text on light |
| steel | `#5E9AC4` | eyebrows/icons on dark |
| steel-ink | `#3B6C8F` | links on light |

**Text-safe (≥4.5:1)** — text/paper 17.85 · text/surface 15.97 · slate/paper 7.83 ·
slate/surface 7.01 · mist/ink 7.46 · flare/ink 5.70 · flare-bright/ink 7.30 ·
flare-deep/paper 6.30 · flare-deep/surface 5.64 · flare-deep/white-label 6.30 ·
steel/ink 6.23 · steel-ink/paper 5.63

**UI-safe only (3.0–4.5)** — flare/paper 3.33

**FAILS — never ship these**
- `flare` as text on paper or surface (3.33) → use `flare-deep`
- `steel-ink` on ink (3.37) → use `steel`

Accent footprint stays under ~5% of any viewport: flare appears on one primary
button, the eyebrow marks, the process rule and the sticky bar. Nothing else.

## Typography

- Display **Bricolage Grotesque** 300/500/700/800 — needs both ends of the
  range for the weight jump
- Body **Public Sans** 400–700
- Data **IBM Plex Mono** 400–600 — prices, counts, labels, captions, cégadatok
- All three with `subsets: ["latin","latin-ext"]` (Hungarian ő/ű)
- `.display` line-height **1.02** — above the 1.0 clipping floor, verified at
  84px with `tetőfelújítás gyűrű`
- Hero caps at `clamp(2.75rem, …, 5.25rem)`; section heads cap at `3.25rem` (~62%)
- Three families total. No italic headings.

## Motion

**Framer Motion 12, not GSAP** — deliberate deviation from the tastemaker
default. Every existing AronDigital site already ships framer-motion; the skill
says extend a healthy existing stack rather than add a dependency.

- One easing everywhere: `[0.22, 1, 0.36, 1]`
- Hero: 4 beats only (rule → headline words → lede+CTA → contact sheet)
- Hero scene: 2.4s push-in from `scale(1.12)`, parallax 14% scene / −6% copy
- Reveals: 22px rise, 0.68s, `once: true`
- Process: the only scroll-linked element — a rule that draws down the steps,
  carrying progress information rather than decorating
- Reduced motion: global CSS kills all transitions; Framer components branch on
  `useReducedMotion()` and collapse to a ≤0.2s opacity fade

## Do not

- `flare` as text on a light surface
- A four-column Product/Company/Resources/Legal footer
- Stock photography, ever
- Rounded cards — radius is 2px; the pill is reserved for buttons
- A second icon family alongside lucide-react
- Invented prices, stats, or testimonials

## Assets

Photography: `/public/munkak/*.jpg`, CC0 from Openverse, credits in
`CREDITS.txt` (repo only, never rendered). **Placeholders — replaced per
client.** Icons: lucide-react, one family. Illustrations: none; this brief is
photographic and an illustration would fight the work photos.
