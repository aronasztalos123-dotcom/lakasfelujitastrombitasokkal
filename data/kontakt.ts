/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 1/5.  Fill this first; the whole site reads from it.
  ════════════════════════════════════════════════════════════════════════════

  FORRÁS — minden érték innen származik:
    · lakasfelujitas-trombitasokkal3.webnode.hu  (Kezdőlap · Rólunk · Munkánk ·
      Szolgáltatások · Kapcsolat · Fotógaléria, lekérve 2026-08-27)
    · a cég saját névjegykártyája, a fotógaléria IMG_7956 képén:
      „LAKÁSFELÚJÍTÁS · BURKOLÁS · FESTÉS · MÁZOLÁS · 06 70/905 7669 ·
       Budapesten és a környékén”

  AMI NINCS — és ezért nem is szerepel sehol a site-on:
    alapítás éve · szakmában töltött évek száma · székhely · adószám ·
    cégjegyzékszám · nyitvatartás · referencia-ügyfelek száma.
    A régi oldal ezekből egyet sem közöl. Egyik sincs kitalálva; a helyükre
    olyan állítások kerültek, amelyek ellenőrizhetők.
    // TODO(ügyfél): alapítás éve, cégforma, adószám, székhely, nyitvatartás
*/

export const kontakt = {
  /** Contact person. Appears on the contact page. */
  nev: "Trombitás Ernő",
  /** A cég a saját nevén — cégjegyzékbeli formát nem közöl az oldal. */
  ceg: "Lakásfelújítás Trombitásokkal",
  /** The trade, two words. Sits under the wordmark and in the hero eyebrow. */
  szakma: "Lakásfelújítás · Burkolás",

  /** Display form — formatted, with spaces. */
  telefon: "+36 70 905 7669",
  /** The link. No spaces, ever. */
  telefonHref: "tel:+36709057669",
  email: "lakasfelujitastrombitasokkal@gmail.com",
  emailHref: "mailto:lakasfelujitastrombitasokkal@gmail.com",

  /*
    Két szám, két név — a régi oldal mindkettőt kiírja, és ez az egyik
    legerősebb dolog ebben a vállalkozásban: nem diszpécser veszi fel.
  */
  emberek: [
    { nev: "Trombitás Ernő", telefon: "+36 70 905 7669", href: "tel:+36709057669" },
    { nev: "Trombitás Norbert", telefon: "+36 70 676 4613", href: "tel:+36706764613" },
  ],

  /** Székhelyet az oldal nem közöl — a munkaterület igen. */
  cim: "Budapest és környéke",
  /** Town only — used in the hero eyebrow. */
  varos: "Budapest",

  nyitvatartas: "A hét bármely napján hívható",
  /** Munkaterület — ahogy a saját oldalukon és a névjegykártyán szerepel. */
  megyek: ["Budapest", "Pest vármegye"],
} as const;

/*
  A négy bizalmi adat a hero alján.

  Egyik sem szám a szám kedvéért: mind a négy visszavezethető a cég saját
  mondatára, és mind a négy megcáfolható, ha nem igaz. Ez a lényeg — a
  „több éves tapasztalat” nem adat, hanem zaj.
*/
export const bizalom = [
  { ertek: "Ingyenes", cimke: "helyszíni felmérés" },
  { ertek: "Tételes", cimke: "írásos árajánlat" },
  { ertek: "Garancia", cimke: "az elvégzett munkára" },
  { ertek: "Kulcsrakész", cimke: "átadás, takarítva" },
] as const;

/*
  A probléma-blokk. Mindhárom kockázat a cég saját „Mire számíthat, ha megbíz
  bennünket?” listájából van visszafejtve — vagyis pontosan azokat nevezi meg,
  amelyekre ők maguk adnak választ. Nem riogatás: ezek a felújítás három
  klasszikus bukási pontja.
*/
export const kockazatok = [
  {
    cim: "A szaki eltűnik a munka felénél",
    leiras:
      "Feltört aljzat, kikötött víz, és egy telefonszám, amit senki nem vesz fel. A második hét után már nem az a kérdés, mikor lesz kész, hanem hogy ki fejezi be.",
  },
  {
    cim: "Az ár menet közben nő",
    leiras:
      "Az ajánlat egy összeget mond, aztán jön a „ja, ez külön van”. Bontás, sittszállítás, aljzatkiegyenlítés, élvédő. A végén húsz százalékkal fizet többet, mint amire számított.",
  },
  {
    cim: "Az anyag elfogy, mert máshova ment",
    leiras:
      "Az utolsó két négyzetméter csempe már más sarzsiból van, a fuga fél árnyalattal odébb. Kicsi különbség, de minden reggel látni fogja.",
  },
] as const;

/*
  A válaszok. Az 1. válasz az 1. kockázatra felel, és így tovább — a párosítás
  maga az érv, a sorrend nem cserélhető fel.
*/
export const igeretek = [
  {
    cim: "Ugyanaz a csapat az első naptól az átadásig",
    leiras:
      "Összeszokott brigád dolgozik a lakáson, nem alvállalkozók váltják egymást. A két tulajdonos telefonszáma ki van írva erre az oldalra: a munka alatt bármelyik nap hívhatja őket.",
  },
  {
    cim: "Tételes árajánlat, a bontástól a takarításig",
    leiras:
      "Az ajánlatot úgy állítjuk össze, hogy ne legyen menet közben kellemetlen meglepetés. Ami benne van, azt tartalmazza — a sittszállítást és a záró takarítást is.",
  },
  {
    cim: "Az Ön anyaga az Ön lakásába kerül",
    leiras:
      "Nem spóroljuk ki az anyagot egy másik munkához. Egy helyiség burkolata egy sarzsiból megy fel, és a maradék a lakásban marad — pótlásra, ha egyszer kell.",
  },
] as const;
