/*
  ════════════════════════════════════════════════════════════════════════════
  SZÖVEGEK — every heading, eyebrow and button label on the site.
  ════════════════════════════════════════════════════════════════════════════

  No copy lives inside a component. Everything a visitor reads is either here or
  in one of the other data/ files. That is what makes this a template rather
  than a site.

  TWO AUTHORING MARKS work in any `cim` field (they go through <Display>):
    *emphasis*   the run jumps from light 300 to bold 800 inside the line
    |            a hard line break

    "A tető ritkán *a tetőn* romlik el.|Általában *a megállapodáson*."

  Mark the words that carry the promise, not the nouns. The weight jump is the
  site's type signature — a heading with nothing marked reads flat.
*/

export const szovegek = {
  /* ── Kezdőlap ──────────────────────────────────────────────────────── */
  hero: {
    /* 4–7 words. The display size is capped; a longer line stacks and breaks
       the fold. Cut the headline rather than letting the type carry it. */
    cim: "[Fő címsor *négy-hét szóban*]",
    lede: "[Egy-két mondat: mit csinálnak, hol, milyen mércével. Nevezze meg a megyét.]",
    /* Path under /public/munkak/. Undefined → labelled placeholder block. */
    foto: undefined as string | undefined,
    ctaElsodleges: "[Elsődleges CTA]",
    /* Sits next to the counter in the glass plate. */
    tapasztalatCimke: "[tapasztalat a szakmában]",
    teruletCimke: "[Munkaterületünk]",
  },

  /* ── Probléma → válasz ─────────────────────────────────────────────── */
  kockazat: {
    eyebrow: "[Rövid felvezető sor]",
    cim: "[Címsor, ami *nevén nevezi* a problémát]",
  },

  /* ── Szolgáltatások ────────────────────────────────────────────────── */
  szolgaltatasok: {
    eyebrow: "[Amit vállalunk]",
    cim: "[Négy szakterület,|egy *mérce*]",
    /* The small link under each service band. */
    linkCimke: "[Árat számolok]",
  },

  /* ── Folyamat ──────────────────────────────────────────────────────── */
  folyamat: {
    eyebrow: "[Hogyan dolgozunk]",
    cim: "[A felméréstől *az átadásig*]",
  },

  /* ── Galéria ───────────────────────────────────────────────────────── */
  galeria: {
    eyebrow: "[Referenciák]",
    cim: "[Minden fotó *saját munka*]",
    linkCimke: "[Összes munka]",
  },

  /* ── GYIK ──────────────────────────────────────────────────────────── */
  gyik: {
    eyebrow: "[Gyakori kérdések]",
    cim: "[Amit a legtöbben *megkérdeznek*]",
  },

  /* ── Záró CTA ──────────────────────────────────────────────────────── */
  zaras: {
    cim: "[Záró mondat,|egy *cselekvéssel*]",
    lede: "[Egy-két mondat: mi történik, ha most jelentkezik. Díjmentes, mennyi idő, mit kap.]",
    ctaElsodleges: "[Elsődleges CTA]",
    ctaEmail: "[E-mail küldése]",
  },

  /* ── Aloldalak fejlécei ────────────────────────────────────────────── */
  oldalak: {
    szolgaltatasok: {
      eyebrow: "[Szolgáltatások]",
      cim: "[Aloldal címsor *kiemeléssel*]",
      lede: "[Egy mondat.]",
    },
    galeria: {
      eyebrow: "[Referenciák]",
      cim: "[Aloldal címsor *kiemeléssel*]",
      lede: "[Egy mondat.]",
    },
    arkalkulator: {
      eyebrow: "[Árkalkulátor]",
      cim: "[Mennyibe kerül *a munka*?]",
      lede: "[Egy mondat: tájékoztató becslés, a pontos ár a díjmentes felmérés után.]",
    },
    kapcsolat: {
      eyebrow: "[Kapcsolat]",
      cim: "[Aloldal címsor *kiemeléssel*]",
      lede: "[Egy mondat.]",
    },
  },

  /* ── Lábléc ────────────────────────────────────────────────────────── */
  footer: {
    oldalakCim: "[Oldalak]",
    teruletCim: "[Munkaterület]",
    /* Leave the AronDigital credit unless the client asks otherwise. */
    kredit: "Készítette az AronDigital",
  },
} as const;
