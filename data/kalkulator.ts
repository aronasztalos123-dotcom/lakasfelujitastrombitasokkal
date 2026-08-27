/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 5/5.  Árkalkulátor.
  ════════════════════════════════════════════════════════════════════════════

  FORRÁSOK — minden szám alább publikált, 2026-os magyar munkadíjtáblából jön.
  Egyetlen érték sincs kitalálva, és egyik sem másolt másik ügyfél oldaláról.

    · https://www.joszaki.hu/arak/csempezes          (2026)
    · https://www.joszaki.hu/arak/szobafestes        (2026. januári jegyzés)
    · https://www.joszaki.hu/arak/laminalt-padlo-lerakas (2026)

  MÓDSZER
    · Minden ár MUNKADÍJ, anyag nélkül. Ahol a végösszeget a megrendelő
      választása dönti el (csempe, padló, festék), ott `ar: "sajat"` áll, és
      a látogató írja be a saját anyagárát. Ez pontosabb és őszintébb, mint
      tippelni helyette.
    · A forrás min–max sávjából a felső-középső érték került be: Budapest a
      vidéki átlag fölött van.
    · Ahol a forrás csomagárat is közöl, a csomagár szerepel, nem a tételek
      összege. A JóSzaki „glettelés 2 rétegben + 2 réteg diszperziós festés”
      sora 2 500–3 300 Ft/m², miközben ugyanott a glettelés és a festés külön
      kiírva együtt 3 600 fölött van. Külön sorokra bontva a kalkulátor
      rendszeresen túlbecsülne, ezért ez egy tétel.

  A becslés tájékoztató. Az összefoglaló panel ezt ki is írja, és ez a feltétele
  annak, hogy egy kivitelező egyáltalán hajlandó legyen számokat publikálni.

  // TODO(ügyfél): a saját munkadíjaival felülírandó a felmérési beszélgetésen.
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
  cim: "Rakja össze a munkát",
  leiras:
    "Kapcsolja be, ami kell, és írja be a négyzetmétereket. Minden szám munkadíj, anyag nélkül — az anyagárat ott adhatja meg, ahol a választott terméktől függ.",
} as const;

export const blokkok: Blokk[] = [
  {
    kulcs: "bontas",
    sorszam: "01",
    cim: "Bontás és előkészítés",
    osszefoglalo:
      "Ami a burkolás és a festés előtt megy: régi burkolat le, aljzat egyenesbe, fal tisztára.",
    teruletCimke: "Érintett felület",
    teruletSugo:
      "A bontandó padló- és falfelület együtt. Egy 4 m²-es fürdő padlója és falai együtt jellemzően 20–25 m².",
    alapbolBe: true,
    tetelek: [
      {
        id: "bontas-burkolat",
        cimke: "Régi burkolat bontása, sittszállítással",
        sugo: "Csempe és padlólap leverése egy rétegben, a törmelék elszállításával.",
        // joszaki/csempezes: régi csempe bontása 3 700–4 500 Ft/m²
        ar: 4200,
      },
      {
        id: "bontas-aljzat",
        cimke: "Aljzatkiegyenlítés",
        sugo: "Önterülő kiegyenlítő réteg, hogy a burkolat ne dolgozzon meg később.",
        // joszaki/laminalt-padlo-lerakas: aljzatkiegyenlítés 1 200 / 2 800 / 4 400
        ar: 2800,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "bontas-falkaparas",
        cimke: "Falkaparás, régi laza réteg eltávolítása",
        sugo: "Régi meszelés, penészes vagy porzó felület leszedése glettelés előtt.",
        // joszaki/szobafestes: falkaparás 635–1 800 Ft/m²
        ar: 1200,
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "bontas-atadas",
        cimke: "Záró takarítás átadás előtt",
        egyseg: "db",
        // joszaki/szobafestes: óradíjas munkák 3 500–8 890 Ft/óra, ~4 óra egy lakásra
        ar: 24000,
        sugo: "Egyszeri tétel az egész lakásra, nem szorzódik a felülettel.",
      },
    ],
  },
  {
    kulcs: "burkolas",
    sorszam: "02",
    cim: "Burkolás",
    osszefoglalo:
      "Fal és padló: kiosztás, ragasztás, fugázás. Vizes helyiségben a szigeteléssel együtt.",
    teruletCimke: "Burkolandó felület",
    teruletSugo: "Fal és padló együtt, négyzetméterben.",
    alapbolBe: true,
    tetelek: [
      {
        id: "burkolas-lap",
        cimke: "Kerámia vagy gres lap felrakása, fugázással",
        sugo: "Kiosztás, ragasztás, fugázás. 10 mm-ig, szabványos lapmérettel.",
        // joszaki/csempezes: kerámia/gres ≤10 mm 8 500–10 000 + fugázás 1 000–4 400
        ar: 10500,
      },
      {
        id: "burkolas-szigeteles",
        cimke: "Vízszigetelés zuhany és kád körül",
        sugo: "Kenhető szigetelés a burkolat alatt. Vizes helyiségben nem opcionális.",
        // joszaki/csempezes: vízszigetelés (fal, padló) 10 000 Ft/m²
        ar: 10000,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "burkolas-anyag",
        cimke: "Burkolóanyag ára",
        sugo: "A csempe m²-ára, ahogy az áruházban látja. Jellemzően 3 000–20 000 Ft/m².",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: true,
      },
    ],
    kiegeszitok: [
      {
        id: "burkolas-elvedo",
        cimke: "Élvédő felrakása",
        egyseg: "fm",
        // joszaki/csempezes: élvédő felrakása 600–4 500 Ft/fm
        ar: 2500,
        sugo: "Folyóméterben, a burkolat kifutó éleire.",
      },
      {
        id: "burkolas-szilikon",
        cimke: "Szilikonos tömítés a csatlakozásoknál",
        egyseg: "fm",
        // joszaki/csempezes: szilikonos tömítés 1 400 Ft/fm
        ar: 1400,
        sugo: "Kád, zuhanytálca és pult mentén.",
      },
    ],
  },
  {
    kulcs: "festes",
    sorszam: "03",
    cim: "Glettelés és festés",
    osszefoglalo: "Sima fal két réteg glettel, aztán két réteg festés.",
    teruletCimke: "Festendő falfelület",
    teruletSugo:
      "Falak és mennyezet együtt. Durva becslés: alapterület × 3, egy átlagos belmagasságú lakásnál.",
    alapbolBe: true,
    tetelek: [
      {
        id: "festes-gletteles",
        cimke: "Glettelés 2 rétegben + 2 réteg festés, csiszolással",
        sugo: "A két munkanem egyben — külön kiszámolva mindkettő drágább lenne.",
        // joszaki/szobafestes: „glettelés 2 rétegben + 2 réteg diszperziós festés”
        // 2 500–3 300 Ft/m²
        ar: 3100,
      },
      {
        id: "festes-alapozas",
        cimke: "Mélyalapozás",
        sugo: "Porzó vagy erősen szívó felületen glettelés előtt.",
        // joszaki/szobafestes: mélyalapozás 255–955 Ft/m²
        ar: 600,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "festes-anyag",
        cimke: "Festék ára",
        sugo: "A festék m²-re jutó ára. Fehér diszperziónál 200 Ft/m² körül indul.",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "festes-szinhatar",
        cimke: "Színhatár képzése",
        egyseg: "fm",
        // joszaki/szobafestes: színhatár képzés 200–760 Ft/fm
        ar: 500,
        sugo: "Két szín találkozásánál, éles vonallal.",
      },
      {
        id: "festes-takaras",
        cimke: "Bútorok és padló takarása",
        egyseg: "m2",
        // joszaki/szobafestes: bútorok takarása fóliával 570–670 Ft/m²
        ar: 620,
        sugo: "Ha a lakás bútorozott marad a munka alatt.",
      },
    ],
  },
  {
    kulcs: "padlo",
    sorszam: "04",
    cim: "Laminált padló",
    osszefoglalo: "Ha nem lap megy a földre, hanem laminált vagy parketta.",
    teruletCimke: "Padlófelület",
    teruletSugo: "A helyiségek alapterülete, ahol laminált padló lesz.",
    alapbolBe: false,
    tetelek: [
      {
        id: "padlo-lerakas",
        cimke: "Laminált padló lerakása",
        sugo: "Úsztatott rakás, dilatációval a falak mentén.",
        // joszaki/laminalt-padlo-lerakas: 2 450 / 3 500 / 4 500 Ft/m²
        ar: 3500,
      },
      {
        id: "padlo-folia",
        cimke: "Párazáró alátétfólia",
        sugo: "A padló alá, az aljzat felől érkező pára ellen.",
        // joszaki/laminalt-padlo-lerakas: párazáró fólia 200–2 600 Ft/m²
        ar: 800,
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "padlo-anyag",
        cimke: "Padlóanyag ára",
        sugo: "A laminált padló m²-ára. Jellemzően 3 000–12 000 Ft/m².",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: true,
      },
    ],
    kiegeszitok: [
      {
        id: "padlo-szegely",
        cimke: "Szegélyléc felrakása",
        egyseg: "fm",
        // joszaki/laminalt-padlo-lerakas: szegély lerakás 200–3 000 Ft/fm
        ar: 1200,
        sugo: "A helyiség kerülete, ajtónyílások nélkül.",
      },
      {
        id: "padlo-profil",
        cimke: "Burkolatváltó profil",
        egyseg: "fm",
        // joszaki/laminalt-padlo-lerakas: burkolatváltó profil 1 700–2 800 Ft/fm
        ar: 2200,
        sugo: "Ahol a laminált padló csempével találkozik.",
      },
    ],
  },
];
