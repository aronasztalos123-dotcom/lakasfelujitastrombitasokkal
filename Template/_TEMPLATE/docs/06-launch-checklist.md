# Launch checklist

Walk this before sending the link. Anything unticked either gets fixed or gets
told to Aron explicitly.

---

## Facts

- [ ] Company name matches the cégjegyzék exactly (Kft. / Bt. / e.v.)
- [ ] Adószám and cégjegyzékszám correct, shown in the contact card and footer
- [ ] Székhely correct
- [ ] Every phone `tel:` href has no spaces; the displayed number is formatted
- [ ] Every e-mail `mailto:` works
- [ ] No invented statistics, testimonials, certifications, or client counts
- [ ] Every remaining guess is marked `// TODO(ügyfél): megerősíteni`
- [ ] Founded year, guarantee and turnaround are real
- [ ] Counties served are correct

## Design (the template's, kept intact)

- [ ] Accent sampled from the client's own logo
- [ ] `--color-flare` fill carries **ink** labels — checked ≥4.5:1 on a real button
- [ ] `--color-flare-deep` carries **white**, and is the accent-as-text colour on light
- [ ] `--color-flare` is **not** used as text on white anywhere (it is 3.33:1)
- [ ] Contrast matrix re-run and `.tastemaker/style-lock.md` updated if any value moved
- [ ] Surface rhythm still alternates; no two dark sections adjacent
- [ ] No second accent, no second icon family, radius still 2px
- [ ] No section heading reaches hero scale
- [ ] Hero headline is 4–7 words with the asterisk emphasis marked
- [ ] The contact sheet has five real jobs marked `kiemelt: true`

## Content

- [ ] Hero headline names the trade and the place, not a category
- [ ] Four trust stats present (or three real ones)
- [ ] Counties strip visible under the hero
- [ ] 4–8 services, all genuinely offered
- [ ] Process steps present, verb first
- [ ] 6–8 FAQ entries, one of them about price
- [ ] At least one real `-tól` price somewhere
- [ ] No banned phrases (`docs/03-content-rules.md`)
- [ ] No lorem ipsum, no leftover TODO strings in visible copy

## Photos

- [ ] Every photo is the client's own — zero stock
- [ ] Every image has real `alt` text
- [ ] `loading="lazy"` on gallery images
- [ ] Before/after pairs given their own category if they exist
- [ ] Remaining placeholders are deliberate and listed for Aron to chase

## Calculator

- [ ] Example block and its warning deleted
- [ ] Every price sourced, sources cited in the header comment
- [ ] Disclaimer visible next to the total
- [ ] Total rounded
- [ ] Summary CTA links to `/kapcsolat#ajanlatkeres`
- [ ] Tested: change area → total changes; toggle item → total changes

## Hungarian

- [ ] `subsets: ["latin", "latin-ext"]` on **every** font
- [ ] `ő` and `ű` render in the same face as the surrounding text — check a
      headline containing "tetőfelújítás" and "űrlap"
- [ ] Accented copy throughout, no stripped diacritics
- [ ] Currency formatted with `ft()` — space separator

## Technical

- [ ] `npm run build` passes with no errors and no type errors
- [ ] Every route returns 200: `/`, `/szolgaltatasok`, `/galeria`,
      `/arkalkulator`, `/kapcsolat`, `/adatvedelem`, `/sitemap.xml`,
      `/robots.txt`
- [ ] No console errors on any page
- [ ] No horizontal scroll at 320px
- [ ] Mobile menu opens, closes on link tap, restores scroll
- [ ] Sticky mobile CTA does not cover the footer
- [ ] Gallery lightbox: opens, arrows, Escape, scroll restored
- [ ] Quote form shows the "call instead" fallback when the API is
      unconfigured — never a silent success
- [ ] `site.domain` set (drives `metadataBase`, sitemap, robots)
- [ ] JSON-LD present; `schemaType` narrowed to the trade where possible
- [ ] Skip link works

## Before sending

- [ ] Deployed and the URL loads on a real phone
- [ ] Footer credits AronDigital
- [ ] You can name, in one sentence, the single thing their current site is
      missing that this one has — that is the message the link goes out with
