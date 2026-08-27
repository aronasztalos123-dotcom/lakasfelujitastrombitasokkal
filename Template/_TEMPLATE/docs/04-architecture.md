# Architecture

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind 4 ·
Framer Motion 12 · lucide-react · react-hook-form + zod. Matches your most
recent builds (`kozakdaniel`, `molnaristvan`, `ZvolenszkiPéter`).

---

## Map

```
app/
  layout.tsx              fonts, metadata, JSON-LD, skip link, chrome
  globals.css             ← tokens + the concept. The only place colour is decided.
  page.tsx                homepage = ordered list of sections
  szolgaltatasok/         services + process + FAQ
  galeria/                filterable gallery
  arkalkulator/           price calculator
  kapcsolat/              quote form + cégadatok card
  adatvedelem/            GDPR notice
  api/ajanlatkeres/       quote endpoint (zod, Resend)
  robots.ts sitemap.ts

components/
  ui/                     ← the design system, five pieces
    Display.tsx           weight-jump headline; *emphasis* and | break marks
    Eyebrow.tsx           section label, 3 variants (mark / rule / index)
    PillButton.tsx        the one button shape, 4 tone variants
    Reveal.tsx            scroll reveal + the shared EASE constant
    CountUp.tsx           number that counts in on first view
    Figure.tsx            the one image wrapper — one grade, one radius
  Navbar.tsx              transparent over hero → frosts on scroll
  Footer.tsx              masthead + hollow wordmark ground layer
  ContactSheet.tsx        the hero photo strip (the rule-break)
  PageHero.tsx            quiet dark fold for interior pages
  StickyMobileCTA.tsx     phone | calculator, below md
  GalleryGrid.tsx         filter + lightbox
  QuoteForm.tsx           zod + a real failure fallback
  kalkulator/Kalkulator.tsx
  sections/               Hero · Stakes · Services · Process · GalleryPreview · Faq · CtaClose

data/                     ← almost all client content lives here
  kontakt.ts site.ts szolgaltatasok.ts galeria.ts kalkulator.ts

lib/cn.ts                 cn() class merge, ft() Hungarian currency
public/munkak/            photography (CC0 placeholders — replace)
```

---

## The data layer is the point

Content lives in typed `data/*.ts`; components render it. That is what makes a
build hours instead of days, and it is the pattern your existing sites already
converged on.

Adding a service updates the band list, the footer, and the quote-form dropdown
at once. Types catch a missing field at build time. **Never hardcode client
content in a component** — if you are typing a phone number into JSX, it belongs
in `data/kontakt.ts`.

The two deliberate exceptions, both in `components/sections/Hero.tsx`:
`HEADLINE` and `HERO_PHOTO`. They sit at the top of the file because the
headline's asterisk marks are a design decision, not a data field.

---

## Homepage composition

`app/page.tsx` is a list. The surface rhythm is load-bearing — never two dark
sections adjacent:

```
Hero            ink       hook
Stakes          surface   problem → answer ledger
Services        paper     solution, 4 alternating bands
Process         ink       how it works, scroll-linked rule
GalleryPreview  surface   proof
CtaClose        ink       close
```

---

## Conventions

**Server by default.** Only `Navbar`, `ContactSheet`, `GalleryGrid`,
`QuoteForm`, `Faq`, `Process`, `Reveal`, `CountUp` and `Kalkulator` are
`"use client"` — they need state or scroll. Keep new sections server-side.

**Icons** from `lucide-react`, one family, 14–19px, `strokeWidth` 2–2.75,
`aria-hidden="true"` when adjacent text carries the meaning.

**Images** go through `components/ui/Figure.tsx`, so the whole set shares one
grade (`.graded`) and one radius. Plain `<img>`, not `next/image` — demo builds
hotlink the client's photos and `next/image` needs every host whitelisted.

**Motion** — one easing (`EASE` from `Reveal.tsx`), reveals wrap a block not
every child, and everything branches on `useReducedMotion()`. Transitions name
their properties; never `transition: all`.

---

## Three Tailwind 4 traps

1. **Comments are scanned.** Tailwind extracts class names from the whole file,
   including commented-out code. An arbitrary-value class with a placeholder
   path in it gets compiled and fails the build with a confusing "Module not
   found". This bit twice while building this template — once in the example
   code, once in the sentence *explaining the trap*. Use inline styles for image
   URLs in comments.
2. **Tokens are `@theme`, not `tailwind.config.js`.** `--color-flare` gives you
   `bg-flare`, `text-flare`, `border-flare`. `--radius-pill` gives
   `rounded-pill`.
3. **`overflow-x: clip`, not `hidden`** on `html`/`body` — `hidden` breaks
   `position: sticky`.

---

## The quote endpoint

`app/api/ajanlatkeres/route.ts` validates with zod, then sends via Resend.

Without `RESEND_API_KEY` it returns **503 on purpose**, and `QuoteForm` shows
"call us instead" with the phone number. A form that appears to succeed while
dropping the enquiry loses a customer silently. For a demo, unconfigured is the
correct state.

Keep the zod schema in the route and in `QuoteForm.tsx` in sync.

---

## SEO

`metadata` from `data/site.ts`, per-page `metadata` exports, `title.template`,
JSON-LD `LocalBusiness` with `areaServed` from `kontakt.megyek`, `sitemap.ts`
and `robots.ts` from `site.domain`, skip link, `lang="hu"`.

Narrow `site.schemaType` to `RoofingContractor` / `Painter` / `Electrician` /
`Plumber` where it applies. Set `site.domain` early — three things read it.
