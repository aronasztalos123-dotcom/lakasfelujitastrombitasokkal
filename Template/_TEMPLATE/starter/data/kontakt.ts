/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 1/5.  Fill this first; the whole site reads from it.
  ════════════════════════════════════════════════════════════════════════════

  Every [bracketed] value below is a placeholder. Replace all of them.

  RULE: every value must trace to a source you can point at — the client's site,
  their Facebook page, or the cégjegyzék. Nothing is invented. If a field is not
  verifiable, delete the line rather than guessing. A fabricated adószám or a
  made-up "500+ elégedett ügyfél" is spotted immediately and kills the demo.

  Mark anything uncertain:  // TODO(ügyfél): megerősíteni
*/

export const kontakt = {
  /** Contact person. Appears on the contact page. */
  nev: "[Kapcsolattartó neve]",
  /** Legal name exactly as in the cégjegyzék. Navbar, footer, contact card. */
  ceg: "[Cégnév]",
  /** The trade, two words. Sits under the wordmark and in the hero eyebrow. */
  szakma: "[Szakma · Szakterület]",

  /** Display form — formatted, with spaces. */
  telefon: "+36 00 000 0000",
  /** The link. No spaces, ever. */
  telefonHref: "tel:+3600000000",
  email: "[email@cegnev.hu]",
  emailHref: "mailto:[email@cegnev.hu]",

  /** Székhely. */
  cim: "[0000 Település, Utca 1.]",
  /** Town only — used in the hero eyebrow next to the founding year. */
  varos: "[Település]",
  /* Cégadatok are the trust signal in this market — do not omit them. */
  adoszam: "[00000000-0-00]",
  cegjegyzekszam: "[00-00-000000]",

  nyitvatartas: "[Hétköznap 0:00–00:00]",
  /** Named counties — this is how people search, and it feeds the JSON-LD. */
  megyek: ["[Megye 1]", "[Megye 2]", "[Megye 3]"],

  /** Numbers, not strings — the hero counter animates `tapasztalatEv`. */
  alapitas: 2000,
  tapasztalatEv: 25,
} as const;

/*
  The four hero trust stats. Always four, always a hard value plus a label.
  Each must be falsifiable — "2004 óta" is a fact, "több éves tapasztalat" is
  noise. Three real ones beat four with a padded fourth.

  Typical set: founding year · guarantee · free survey · quote turnaround.
*/
export const bizalom = [
  { ertek: "[Év]", cimke: "[óta a szakmában]" },
  { ertek: "[0 év]", cimke: "[garancia]" },
  { ertek: "[Ingyenes]", cimke: "[helyszíni felmérés]" },
  { ertek: "[00 óra]", cimke: "[árajánlat]" },
] as const;

/*
  The problem beat — the section most trade sites skip, and why they read as
  brochures. Name what actually goes wrong when a customer picks the wrong
  contractor. Specific, in their words, no fearmongering.

  Exactly three. Each one is answered by the matching item in `igeretek` below,
  and the two are rendered side by side — the pairing IS the argument, so keep
  the order aligned.
*/
export const kockazatok = [
  {
    cim: "[Kockázat 1 — rövid, konkrét címsor]",
    leiras: "[Egy-két mondat arról, mi történik a gyakorlatban. Konkrétan.]",
  },
  {
    cim: "[Kockázat 2]",
    leiras: "[Egy-két mondat.]",
  },
  {
    cim: "[Kockázat 3]",
    leiras: "[Egy-két mondat.]",
  },
] as const;

/*
  The answers. Item 1 answers risk 1, and so on — keep them aligned.
*/
export const igeretek = [
  {
    cim: "[Válasz 1 — mit tesz a cég másképp]",
    leiras: "[Egy-két mondat. Szám, anyag, határidő — ne jelző.]",
  },
  {
    cim: "[Válasz 2]",
    leiras: "[Egy-két mondat.]",
  },
  {
    cim: "[Válasz 3]",
    leiras: "[Egy-két mondat.]",
  },
] as const;
