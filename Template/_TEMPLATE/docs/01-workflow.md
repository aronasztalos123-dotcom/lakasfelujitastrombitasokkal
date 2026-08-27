# Production workflow

Lead → sendable demo. The design is already done, so every step below is
content work.

---

## 0. Spin up — 2 min

```bash
cp -r "C:/Website designs/_TEMPLATE/starter" "C:/Website designs/<ugyfel>"
cd "C:/Website designs/<ugyfel>"
cp ../_TEMPLATE/AGENTS.md .
echo "@AGENTS.md" > CLAUDE.md
npm install
npm run dev
```

A complete, animated site is running before you have typed a word.

---

## 1. Recon — 20 min

Their site, their Facebook page and the cégjegyzék, side by side.

| Fact | Lands in |
|------|----------|
| Legal name (Kft./Bt./e.v.) | `data/kontakt.ts` |
| Phone, e-mail | `kontakt.ts` — and everywhere |
| Székhely, adószám, cégjegyzékszám | `kontakt.ts` |
| Founded year, years of experience | hero stats + counter |
| Counties served | `kontakt.megyek` |
| 4 services they actually sell | `data/szolgaltatasok.ts` |
| Photo URLs — **at least 5 good ones** | `data/galeria.ts` |
| Any published price | calculator + service bands |
| Guarantee, quote turnaround | trust stats |
| Logo colour | `--color-flare` in `globals.css` |

Also note what is *wrong* with their current site. That is the pitch, and it is
the one line the link goes out with.

**Anything unverifiable stays out.** Mark it `// TODO(ügyfél): megerősíteni`.

---

## 2. Accent + logo — 15 min

Sample the accent from their logo. Respect the three-depth contract in
`03-content-rules.md` — flare carries ink labels, flare-deep carries white, and
flare is never text on white. Run the contrast check.

Drop their mark into `components/Navbar.tsx`.

This is the single highest-leverage 15 minutes in the build: the accent is what
makes the prospect recognise the site as theirs.

---

## 3. Content — 50 min

In order. Each file is self-documenting.

1. `data/kontakt.ts` — facts, trust stats, the three risks and three answers
2. `data/site.ts` — domain, SEO, nav, `schemaType`
3. `data/szolgaltatasok.ts` — services, process, FAQ
4. `data/galeria.ts` — photos; mark five `kiemelt: true`
5. `components/sections/Hero.tsx` — `HEADLINE` and `HERO_PHOTO` only

The page re-renders as you type.

---

## 4. Pricing — 30 min

`data/kalkulator.ts`. Source every figure, cite it, delete the illustrative
block and its warning. See `05-kalkulator.md`.

This is the feature their competitors do not have. Worth the half hour.

---

## 5. Photos — 20 min

Five strong shots minimum for the contact sheet, six for the gallery. Drop into
`/public/munkak/` or hotlink from their host.

Delete the shipped CC0 placeholders. They are not the client's work.

---

## 6. Check — 15 min

```bash
npm run build
npm start
```

Walk `06-launch-checklist.md`. Check 320px. Check `ő` and `ű`.

---

## 7. Ship

```bash
npx vercel --prod
```

Send the link with one line naming the thing their current site is missing.

---

## Budget

| Step | Time |
|------|------|
| Spin up | 2 min |
| Recon | 20 min |
| Accent + logo | 15 min |
| Content | 50 min |
| Pricing | 30 min |
| Photos | 20 min |
| Check + ship | 15 min |
| **Total** | **~2.5 hours** |

Drop the calculator and it is under two. The first build takes longer; by the
third it is a half-day including the recon call.

The design step that used to cost a day is gone — that is the whole point of
the template, and also its constraint: you do not get to redesign per client.
When a client genuinely warrants a different visual concept, that is a separate,
deliberate job (`02-design-concept.md`), not something to drift into.
