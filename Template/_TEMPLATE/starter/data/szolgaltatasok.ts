/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 3/5.  Services, process, FAQ.
  ════════════════════════════════════════════════════════════════════════════

  Order the services the way the trade actually runs — a roof goes structure →
  covering → flashing; a renovation runs outside-in. Never alphabetical. Where
  the work has a real sequence, the ordering itself carries information.

  4 entries fills the layout. Each renders as a full-width alternating band with
  a photo, so every one needs an image and a reason to exist.

  RULE: only what they actually do. Never pad the list from a competitor's site.
*/

export interface Szolgaltatas {
  slug: string;
  cim: string;
  /** One line for the eyebrow. Concrete, not adjectival. */
  rovid: string;
  /** Two or three sentences. Material, method, timeframe. */
  leiras: string;
  /** Exactly three. Each carries a number, a material or a timeframe. */
  pontok: readonly string[];
  /** Path under /public/munkak/. Leave undefined → labelled placeholder. */
  kep?: string;
  kepAlt: string;
  /** One real "-tól" figure beats "egyedi árajánlat alapján". Optional. */
  arTol?: string;
}

export const szolgaltatasok: Szolgaltatas[] = [
  {
    slug: "szolgaltatas-1",
    cim: "[Szolgáltatás 1]",
    rovid: "[Egy sor, ami konkrétumot mond — nem jelzőt.]",
    leiras:
      "[Két-három mondat: mit takar a munka, mivel kezdődik, mivel fejeződik be. Anyag, módszer, határidő.]",
    pontok: [
      "[Pont 1 — szám, anyag vagy határidő]",
      "[Pont 2]",
      "[Pont 3]",
    ],
    kep: undefined,
    kepAlt: "[Szolgáltatás 1 — fotó]",
    arTol: "[00 000 Ft-tól/m²]",
  },
  {
    slug: "szolgaltatas-2",
    cim: "[Szolgáltatás 2]",
    rovid: "[Egy sor.]",
    leiras: "[Két-három mondat.]",
    pontok: ["[Pont 1]", "[Pont 2]", "[Pont 3]"],
    kep: undefined,
    kepAlt: "[Szolgáltatás 2 — fotó]",
    arTol: "[00 000 Ft-tól/m²]",
  },
  {
    slug: "szolgaltatas-3",
    cim: "[Szolgáltatás 3]",
    rovid: "[Egy sor.]",
    leiras: "[Két-három mondat.]",
    pontok: ["[Pont 1]", "[Pont 2]", "[Pont 3]"],
    kep: undefined,
    kepAlt: "[Szolgáltatás 3 — fotó]",
  },
  {
    slug: "szolgaltatas-4",
    cim: "[Szolgáltatás 4]",
    rovid: "[Egy sor.]",
    leiras: "[Két-három mondat.]",
    pontok: ["[Pont 1]", "[Pont 2]", "[Pont 3]"],
    kep: undefined,
    kepAlt: "[Szolgáltatás 4 — fotó]",
  },
];

/*
  How the job runs, start to finish. 3–5 steps, verb first.

  This block does more work than it looks like: a buyer worried about being
  left with a half-finished job is reassured by seeing the work has a defined
  sequence and a defined end.

  `ido` is the small mono label above each step — a day count, a stage, or a
  date. Keep it short.
*/
export const folyamat = [
  {
    cim: "[1. lépés]",
    leiras: "[Egy mondat arról, mi történik ebben a lépésben.]",
    ido: "[0. nap]",
  },
  {
    cim: "[2. lépés]",
    leiras: "[Egy mondat.]",
    ido: "[1. nap]",
  },
  {
    cim: "[3. lépés]",
    leiras: "[Egy mondat.]",
    ido: "[Egyeztetés szerint]",
  },
  {
    cim: "[4. lépés]",
    leiras: "[Egy mondat.]",
    ido: "[0–0 munkanap]",
  },
] as const;

/*
  6–8 real questions — the ones that actually stop someone calling.

  One MUST be about price. That answer is one of the highest-value elements on
  the whole site: nearly every competitor writes "egyedi árajánlat alapján",
  and a real range is what earns the call.
*/
export const gyik = [
  {
    kerdes: "[Kérdés az árról — ezt soha ne hagyd ki]",
    valasz:
      "[Mitől függ az ár, majd legalább egy valós «-tól» szám. Zárd azzal, hogy a pontos ár a díjmentes felmérés után derül ki.]",
  },
  {
    kerdes: "[Mennyi idő alatt kapok árajánlatot?]",
    valasz: "[Egy-két mondat.]",
  },
  {
    kerdes: "[Meddig tart egy átlagos munka?]",
    valasz: "[Egy-két mondat.]",
  },
  {
    kerdes: "[Kérdés 4]",
    valasz: "[Egy-két mondat.]",
  },
  {
    kerdes: "[Kérdés 5 — pl. garancia]",
    valasz: "[Egy-két mondat.]",
  },
  {
    kerdes: "[Kérdés 6 — pl. hulladékelszállítás]",
    valasz: "[Egy-két mondat.]",
  },
  {
    kerdes: "[Kérdés 7 — pl. milyen területen dolgoznak]",
    valasz: "[Egy-két mondat.]",
  },
] as const;
