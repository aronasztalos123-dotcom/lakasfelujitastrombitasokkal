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

  Mark the words that carry the promise, not the nouns. The weight jump is the
  site's type signature — a heading with nothing marked reads flat.
*/

export const szovegek = {
  /* ── Kezdőlap ──────────────────────────────────────────────────────── */
  hero: {
    /* 4–7 words. The display size is capped; a longer line stacks and breaks
       the fold. Cut the headline rather than letting the type carry it. */
    cim: "Budapesti lakásfelújítás, *az utolsó fugáig*",
    lede:
      "Teljes körű és részleges felújítás Budapesten és környékén. A bontástól a záró takarításig egy csapat viszi a lakást, két tulajdonossal, akik a hét bármely napján felveszik a telefont.",
    /* Path under /public/munkak/. Undefined → labelled placeholder block. */
    foto: "/munkak/IMG_5179.webp" as string | undefined,
    ctaElsodleges: "Kiszámolom az árat",
    /* Sits next to the counter in the glass plate. The counter itself is the
       number of photographs in data/galeria.ts — it cannot drift, and it is
       the one statistic this business can actually prove. */
    tapasztalatCimke: "saját munkafotó ezen az oldalon",
    teruletCimke: "Munkaterületünk",
  },

  /* ── Probléma → válasz ─────────────────────────────────────────────── */
  kockazat: {
    eyebrow: "Amiért félni szoktak a felújítástól",
    cim: "Három dolog, ami *félbehagy* egy lakást",
  },

  /* ── Szolgáltatások ────────────────────────────────────────────────── */
  szolgaltatasok: {
    eyebrow: "Amit vállalunk",
    cim: "Négy munkanem,|egy *brigád*",
    /* The small link under each service band. */
    linkCimke: "Árat számolok",
  },

  /* ── Folyamat ──────────────────────────────────────────────────────── */
  folyamat: {
    eyebrow: "Hogyan dolgozunk",
    cim: "A felméréstől *a kulcsátadásig*",
  },

  /* ── Galéria ───────────────────────────────────────────────────────── */
  galeria: {
    eyebrow: "Munkáink",
    cim: "Minden fotó *a saját munkánk*",
    linkCimke: "Összes munka",
  },

  /* ── GYIK ──────────────────────────────────────────────────────────── */
  gyik: {
    eyebrow: "Gyakori kérdések",
    cim: "Amit a felmérés előtt *meg szoktak kérdezni*",
  },

  /* ── Záró CTA ──────────────────────────────────────────────────────── */
  zaras: {
    cim: "Nézzük meg|*a lakást*.",
    lede:
      "Írja meg, mit tervez, vagy hívjon minket a hét bármely napján. A helyszíni felmérés díjmentes, és utána tételes, írásos árajánlatot kap — nem egy kerek összeget telefonon.",
    ctaElsodleges: "Kérek egy felmérést",
    ctaEmail: "E-mail küldése",
  },

  /* ── Aloldalak fejlécei ────────────────────────────────────────────── */
  oldalak: {
    szolgaltatasok: {
      eyebrow: "Szolgáltatások",
      cim: "Amit egy lakáson *elvégzünk*",
      lede: "Bontástól a záró takarításig, egy csapattal, egy felelőssel.",
    },
    galeria: {
      eyebrow: "Munkáink",
      cim: "Budapesti lakások, *előtte és utána*",
      lede: "Minden kép a saját kivitelezésünkről készült, telefonnal, munka közben.",
    },
    arkalkulator: {
      eyebrow: "Árkalkulátor",
      cim: "Mennyibe kerül *a felújítás*?",
      lede:
        "Tájékoztató becslés a 2026-os budapesti munkadíjakból. A pontos ár a díjmentes helyszíni felmérés után derül ki.",
    },
    kapcsolat: {
      eyebrow: "Kapcsolat",
      cim: "Két szám, két *ember*",
      lede: "Ernő vagy Norbert veszi fel. Nem diszpécser, nem visszahívós rendszer.",
    },
  },

  /* ── Lábléc ────────────────────────────────────────────────────────── */
  footer: {
    oldalakCim: "Oldalak",
    /* A lábléc alján átvágott, üreges háttérszó. A teljes cégnév 29 karakter,
       az 22vw-nél két betűig levágódna — a vezetéknév a felismerhető fele. */
    hattersor: "Trombitásokkal",
    teruletCim: "Munkaterület",
    /* Leave the AronDigital credit unless the client asks otherwise. */
    kredit: "Készítette az AronDigital",
  },
} as const;
