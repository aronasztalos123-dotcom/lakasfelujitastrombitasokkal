/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 5/5.  Árkalkulátor.
  ════════════════════════════════════════════════════════════════════════════

  The strongest conversion feature on these sites, and the one competitors never
  have. It works because the visitor's real question is "am I in the right
  ballpark?" — and this answers it without them having to phone anyone and feel
  sold to.

  SOURCING RULE — DO NOT INVENT PRICES.
  The numbers below are round dummy values so the calculator is demonstrable out
  of the box. They mean nothing. Replace every one.

  Take figures from a published price list and cite it here:
    joszaki.hu/arak/<szakma>
    daibau.hu/arak/<szakma>
  Where the source gives a range, take a value near the middle and adjust for
  the client's region. Where the price depends entirely on the product the
  customer picks (tile, covering, flooring), use `ar: "sajat"` and let them type
  it in — more honest and more accurate than guessing.

  Always keep the "tájékoztató becslés / a pontos ár a felmérés után" framing in
  the summary panel. That is what makes a client comfortable publishing numbers
  at all.

  Források ehhez az oldalhoz:
    - TODO(ügyfél): [forrás URL]
*/

export type Egyseg = "m2" | "fm" | "db" | "ora";

export const egysegCimke: Record<Egyseg, string> = {
  m2: "m²",
  fm: "fm",
  db: "db",
  ora: "óra",
};

export interface Tetel {
  id: string;
  cimke: string;
  /** One line saying what is included. Shown under the label. */
  sugo?: string;
  /** Ft per unit, or "sajat" when the customer supplies the material price. */
  ar: number | "sajat";
  /** Toggleable items default to `alapbolBe`; non-toggleable always count. */
  kapcsolhato?: boolean;
  alapbolBe?: boolean;
}

export interface Kiegeszito {
  id: string;
  cimke: string;
  egyseg: Egyseg;
  ar: number;
  sugo?: string;
}

export interface Blokk {
  kulcs: string;
  /** "01", "02" — zero-padded, shown as a numeral. */
  sorszam: string;
  cim: string;
  osszefoglalo: string;
  /** What the line items multiply by, e.g. "Tetőfelület". */
  teruletCimke: string;
  teruletSugo?: string;
  alapbolBe?: boolean;
  tetelek: Tetel[];
  kiegeszitok: Kiegeszito[];
}

export const kalkulatorBevezeto = {
  cim: "[Állítsa össze a munkát]",
  leiras: "[Egy mondat arról, hogyan használja a látogató a kalkulátort.]",
} as const;

export const blokkok: Blokk[] = [
  {
    kulcs: "blokk-1",
    sorszam: "01",
    cim: "[Munkanem 1]",
    osszefoglalo: "[Egy sor arról, mit tartalmaz ez a blokk.]",
    teruletCimke: "[Felület]",
    teruletSugo: "[Hogyan mérje meg az ügyfél — egy mondat.]",
    alapbolBe: true,
    tetelek: [
      {
        id: "b1-t1",
        cimke: "[Alaptétel — mindig beleszámít]",
        sugo: "[Mit foglal magában.]",
        ar: 2000, // DUMMY
      },
      {
        id: "b1-t2",
        cimke: "[Választható tétel]",
        sugo: "[Ki-be kapcsolható.]",
        ar: 1500, // DUMMY
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "b1-t3",
        cimke: "[Anyagár]",
        sugo: "[A megrendelő adja meg, mert a választott terméktől függ.]",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: true,
      },
    ],
    kiegeszitok: [
      {
        id: "b1-k1",
        cimke: "[Egyszeri tétel]",
        egyseg: "db",
        ar: 30000, // DUMMY
        sugo: "[Nem szorzódik a felülettel.]",
      },
    ],
  },
  {
    kulcs: "blokk-2",
    sorszam: "02",
    cim: "[Munkanem 2]",
    osszefoglalo: "[Egy sor.]",
    teruletCimke: "[Hossz]",
    teruletSugo: "[Hogyan mérje meg az ügyfél.]",
    alapbolBe: true,
    tetelek: [
      { id: "b2-t1", cimke: "[Alaptétel]", ar: 4000 }, // DUMMY
      {
        id: "b2-t2",
        cimke: "[Választható tétel]",
        ar: 2500, // DUMMY
        kapcsolhato: true,
        alapbolBe: true,
      },
    ],
    kiegeszitok: [
      { id: "b2-k1", cimke: "[Egyszeri tétel]", egyseg: "db", ar: 20000, sugo: "[Rövid súgó.]" }, // DUMMY
    ],
  },
  {
    kulcs: "blokk-3",
    sorszam: "03",
    cim: "[Munkanem 3 — alapból kikapcsolva]",
    osszefoglalo: "[Egy sor.]",
    teruletCimke: "[Felület]",
    teruletSugo: "[Hogyan mérje meg az ügyfél.]",
    alapbolBe: false,
    tetelek: [
      { id: "b3-t1", cimke: "[Munkadíj]", ar: 3000 }, // DUMMY
      {
        id: "b3-t2",
        cimke: "[Anyagár]",
        sugo: "[A megrendelő adja meg.]",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [],
  },
];
