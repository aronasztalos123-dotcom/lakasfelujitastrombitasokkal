/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 3/5.  Services, process, FAQ.
  ════════════════════════════════════════════════════════════════════════════

  A négy sáv a cég saját listáiból áll össze:
    · a névjegykártya négy szava — „lakásfelújítás · burkolás · festés · mázolás”
    · a Szolgáltatások oldal öt tétele — szigetelés, fürdőszoba, konyha,
      burkolás, belsőépítészeti tervezés
    · a Munkánk oldal három részletes munkanem-listája (konyha, szoba, fürdő)

  A szigetelés az 1. sávba került (a teljes felújítás része), a belsőépítészeti
  tervezés pedig a 2. és 3. sáv pontjai közé — mindkettőre van saját bizonyíték
  a galériában: egy fürdőszoba-látványterv és egy alaprajz.

  ÁRAK — a „-tól” értékek forrása JóSzaki 2026-os budapesti munkadíjtáblái,
  ugyanazok, amelyekből a kalkulátor dolgozik (lásd data/kalkulator.ts fejléc).
  Mind munkadíj, anyag nélkül. A teljes felújításra szándékosan nincs „-tól”
  szám: a piaci m²-árak gépészetet és villanyszerelést is tartalmaznak, ez a
  cég viszont felületi munkákra szerződik — egy átvett szám itt félrevezetne.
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
    slug: "teljes-lakasfelujitas",
    cim: "Teljes körű lakásfelújítás",
    rovid: "A bontástól a záró takarításig, egy csapattal",
    leiras:
      "A lakás átvételétől a kulcsátadásig mi visszük a munkanemeket: bontás, sittszállítás, aljzatkiegyenlítés, hő- és vízszigetelés, gipszkartonozás, burkolás, festés. Nem alvállalkozók váltják egymást a lakásban, és nem Önnek kell összehangolnia, mikor kinek kell jönnie.",
    pontok: [
      "Bontás és sittszállítás — benne van a tételes ajánlatban",
      "Szigetelés, aljzatkiegyenlítés, gipszkartonozás egy kézben",
      "Záró takarítás, aztán kulcsrakészen visszaadjuk a lakást",
    ],
    kep: "/munkak/IMG_6588.webp",
    kepAlt: "Egybenyitott konyha és nappali egy teljesen felújított lakásban",
  },
  {
    slug: "furdoszoba-felujitas",
    cim: "Fürdőszoba-felújítás",
    rovid: "Vízszigeteléssel, kiosztás szerint burkolva",
    leiras:
      "A régi burkolat bontása után jön a gépészet, a vízszigetelés a zuhany és a kád körül, majd az aljzatkiegyenlítés. Burkolni csak ezután kezdünk — és előtte kiosztjuk a lapot, hogy ne a legláthatóbb sarokba essen a vágás. Ha kéri, a burkolatokról látványtervet is készítünk.",
    pontok: [
      "Vízszigetelés a zuhany és a kád körül, burkolás előtt",
      "Előfalazás, gipszkartonozás, zuhany- és kádbeépítés",
      "Fugázás, élvédő és szilikonos tömítés a csatlakozásoknál",
    ],
    kep: "/munkak/IMG_1766.webp",
    kepAlt: "Zöld csempés fürdőszoba fa pulttal, felújítás után",
    arTol: "10 500 Ft-tól/m²",
  },
  {
    slug: "konyha-atalakitas",
    cim: "Konyha átalakítás",
    rovid: "Tervezéstől a beépített gépek beüzemeléséig",
    leiras:
      "Kezdjük azzal, hogy megbeszéljük, hol legyen a mosogató, hova kerül a konnektor és milyen magasan világítson a pult. Utána jön a bontás, a gépészet, a hátfal burkolása vagy festése, végül a szekrénysor összeszerelése és a gépek beépítése.",
    pontok: [
      "Tanácsadás, tervezés, teljes költségvetés a bontás előtt",
      "Hátfal burkolása vagy dekorfestése, konnektorkiosztással",
      "Konyhaszekrény összeszerelése, beépítése, gépesítés",
    ],
    kep: "/munkak/IMG_5179.webp",
    kepAlt: "Fekete konyha tömörfa munkalappal, halszálka parkettán",
  },
  {
    slug: "burkolas-festes-mazolas",
    cim: "Burkolás, festés, mázolás",
    rovid: "Ha nem az egész lakás, csak egy munkanem kell",
    leiras:
      "Nem minden felújítás teljes felújítás. Fal- és padlóburkolást, glettelést, festést, tapétázást és nyílászáró-mázolást önállóan is vállalunk — ugyanazzal az előkészítéssel, mint amikor az egész lakás a miénk.",
    pontok: [
      "Fal- és padlóburkolás fugázással, élvédővel, lézeres kiosztással",
      "Glettelés két rétegben, csiszolva, majd festés két rétegben",
      "Tapétázás, egyedi falburkolat, régi ajtók és ablakok mázolása",
    ],
    kep: "/munkak/IMG_5496.webp",
    kepAlt: "Metrócsempe lézervonalhoz igazítva, burkolás közben",
    arTol: "3 100 Ft-tól/m²",
  },
];

/*
  How the job runs, start to finish.
*/
export const folyamat = [
  {
    cim: "Hívjon vagy írjon",
    leiras:
      "Elmondja, mit tervez, és melyik helyiségekről van szó. Ha van alaprajz vagy fotó a lakásról, küldje el — abból már sokat lehet látni.",
    ido: "0. nap",
  },
  {
    cim: "Díjmentes helyszíni felmérés",
    leiras:
      "Végigmegyünk a lakáson, felmérjük a felületeket és a gépészetet. Elmondjuk azt is, ha valamit nem javaslunk — ez legalább annyira fontos, mint a többi.",
    ido: "Egyeztetett időpontban",
  },
  {
    cim: "Tételes, írásos árajánlat",
    leiras:
      "Munkanemenként, négyzetméterre bontva, a bontással és a sittszállítással együtt. Ami nincs benne, azt is leírjuk, hogy ne menet közben derüljön ki.",
    ido: "A felmérés után",
  },
  {
    cim: "Kivitelezés, majd kulcsrakész átadás",
    leiras:
      "Egyeztetett sorrendben és határidőre dolgozunk. A végén elvisszük a sittet, kitakarítunk, és olyan állapotban adjuk vissza a lakást, ahová mi is beköltöznénk.",
    ido: "Ütemterv szerint",
  },
] as const;

/*
  6–8 real questions — the ones that actually stop someone calling.

  Ahol a cég nem közöl vállalást (átfutási idő, garancia hossza, ütemterv),
  ott a válasz nem talál ki egyet: megmondja, mikor derül ki. Ezek a hívás
  utáni első kérdések listája is egyben.
  // TODO(ügyfél): vállalt ajánlatadási határidő · garancia hossza ·
  //               tipikus átfutási idő fürdőre és teljes lakásra
*/
export const gyik = [
  {
    kerdes: "Mennyibe kerül egy lakásfelújítás?",
    valasz:
      "Attól függ, mennyit kell bontani és milyen burkolat megy vissza. Tájékozódásnak: a glettelés két rétegben plusz két réteg festés 3 100 Ft/m² körül indul, a fal- és padlóburkolás fugázással 10 500 Ft/m² körül, mind munkadíj, anyag nélkül. Az árkalkulátorban helyiségenként össze tudja rakni a sajátját, a pontos ár pedig a díjmentes felmérés után derül ki.",
  },
  {
    kerdes: "Mennyi idő alatt kapok árajánlatot?",
    valasz:
      "Először felmérési időpontot egyeztetünk — a hét bármely napján hívhat minket. Az írásos, tételes ajánlatot a helyszíni felmérés után küldjük, és a felméréskor megmondjuk, mikorra.",
  },
  {
    kerdes: "Meddig tart egy fürdőszoba vagy egy teljes lakás?",
    valasz:
      "Ez a bontás mértékén és a szárazállási időkön múlik: az aljzatnak és a vízszigetelésnek ki kell kötnie, mielőtt burkolat kerülne rá, ezt nem lehet siettetni. Konkrét ütemtervet a felmérés után adunk, és azt tartjuk is.",
  },
  {
    kerdes: "Ki viszi el a sittet?",
    valasz:
      "Mi. A bontás és a sittszállítás benne van a tételes ajánlatban, nem külön sor a végén. A munka végén kitakarítunk.",
  },
  {
    kerdes: "Ki választja ki a csempét, a festéket, a padlót?",
    valasz:
      "Ön dönt, mi pedig őszintén elmondjuk a véleményünket és a javaslatainkat — azt is, ha egy burkolat az adott helyiségben nem fog jól működni. A kivitelezés az Ön igényei szerint megy, minden részletet egyeztetünk.",
  },
  {
    kerdes: "Vállalnak garanciát?",
    valasz:
      "Igen, az általunk elvégzett munkára garanciát vállalunk. A pontos feltételeket az árajánlat tartalmazza.",
  },
  {
    kerdes: "Ki lesz a kapcsolattartóm a munka alatt?",
    valasz:
      "Trombitás Ernő vagy Trombitás Norbert. Mindkettőnk száma ki van írva erre az oldalra, és a munka alatt is minket hív — nem diszpécsert, nem visszahívós rendszert.",
  },
  {
    kerdes: "Hol dolgoznak?",
    valasz: "Budapesten és a környékén, Pest vármegyében.",
  },
] as const;
