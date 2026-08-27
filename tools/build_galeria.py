# -*- coding: utf-8 -*-
"""Generates data/galeria.ts from the mapping below and validates it against
the files actually sitting in public/munkak/."""
import io, os

# (fájlnév kiterjesztés nélkül, kategória, felirat) — a sorrend a megjelenési sorrend
E = [
    # ── Fürdőszoba ───────────────────────────────────────────────────────
    ("IMG_1766", "furdoszoba", "Zöld csempés fürdőszoba, fa pulttal és beépített mosógéppel"),
    ("IMG_1767", "furdoszoba", "Ugyanaz a fürdő a mosdó felől, tükörrel"),
    ("IMG_2252", "furdoszoba", "Kád a zöld csempe és a mintás padlólap találkozásánál"),
    ("IMG_2251", "furdoszoba", "Zuhanyfal és kád, ablak melletti burkolással"),
    ("IMG_2253", "furdoszoba", "Fűtött törölközőszárító a zöld falon, geometrikus padlóval"),
    ("IMG_1868", "furdoszoba", "Ugyanennek a fürdőnek a látványterve, kivitelezés előtt"),
    ("IMG_9611", "furdoszoba", "Fahatású csempeburkolat és trópusmintás tapéta egy mosdóban"),
    ("IMG_9609", "furdoszoba", "A fahatású burkolat kész falszakasza, beépített tartállyal"),
    ("IMG_9497", "furdoszoba", "A fahatású lapok sarokillesztése, ragasztás közben"),
    ("IMG_9498", "furdoszoba", "Lapok sorról sorra, a kiosztás szerint"),
    ("IMG_9494", "furdoszoba", "Vízszintezés burkolás közben"),
    ("IMG_9381", "furdoszoba", "Ahol a csempe és a tapéta összeér: éles vonal, takaróléc nélkül"),
    ("IMG_1937", "furdoszoba", "Metrócsempés fürdő, előfalazott tartállyal"),
    ("IMG_2021", "furdoszoba", "Fehér mozaikpadló és metrócsempe egy belső fürdőben"),
    ("IMG_2023", "furdoszoba", "Wc és mosdó beépítése a burkolás után"),
    ("IMG_1761", "furdoszoba", "Fürdő felülnézetből: fa pult, zöld csempe, mintás padló"),
    ("IMG_5190", "furdoszoba", "Beépített kád, bézs nagyformátumú burkolattal"),
    ("IMG_7568", "furdoszoba", "Zuhanykabin és szabadon álló kád egy térben"),
    ("IMG_9612", "furdoszoba", "Zuhanykabin szürke nagyformátumú lapokkal"),
    ("IMG_9228", "furdoszoba", "Csempefal mozaik dekorsávval"),
    ("IMG_8768", "furdoszoba", "Nagyformátumú lapok a fürdő teljes falán"),
    ("IMG_1619", "furdoszoba", "Nagyformátumú fehér falburkolat, minimális fugával"),
    ("IMG_1003", "furdoszoba", "Fekete-fehér csempesáv egy fürdőszobában"),
    ("IMG_1898", "furdoszoba", "Csempézés közben, a fa pult beépítése előtt"),
    ("IMG_6624", "furdoszoba", "Mintás dekorcsempe felrakása, méretre vágás közben"),
    ("IMG_9440", "furdoszoba", "Vakolatjavítás a burkolás előtt"),

    # ── Konyha ───────────────────────────────────────────────────────────
    ("IMG_5179", "konyha", "Fekete konyha tömörfa munkalappal, halszálka parkettán"),
    ("IMG_6588", "konyha", "Konyha és nappali egybenyitva, pultbárral"),
    ("IMG_1745", "konyha", "Fehér konyhasziget bárszékekkel, kerti kilátással"),
    ("IMG_1744", "konyha", "Ugyanaz a konyha a beépített sütő felől"),
    ("IMG_1743", "konyha", "A konyhasziget és a pult találkozása"),
    ("IMG_6591", "konyha", "Világos konyha rejtett pultvilágítással"),
    ("IMG_6590", "konyha", "Konyha és étkező boltív alatt"),
    ("IMG_1980", "konyha", "Geometrikus hátfal és fekete munkalap, konnektorkiosztással"),
    ("IMG_7566", "konyha", "Ugyanaz a hátfal a felsőszekrények alatt"),
    ("IMG_1985", "konyha", "A geometrikus falfestés sarokba fordulása, sötét padlóval"),
    ("IMG_1984", "konyha", "A hátfal részlete a beépített készülék mellett"),
    ("IMG_1377", "konyha", "Mintás konyhai csempesáv felrakás közben"),
    ("IMG_1381", "konyha", "A mintás sáv vízszintezése"),
    ("IMG_8391", "konyha", "Konyha kék lábazatfestéssel, a folyosó felé megnyitva"),

    # ── Lakótér, festés ──────────────────────────────────────────────────
    ("IMG_7569", "lakoter", "Nappali szárnyas ablakokkal, a felújítás után"),
    ("IMG_6589", "lakoter", "Hálószoba a kétszárnyú ajtón át"),
    ("IMG_8381", "lakoter", "Hálószoba kék lábazatfestéssel, felújított parkettán"),
    ("IMG_8383", "lakoter", "Dolgozósarok beépített asztallal, kék falszakasszal"),
    ("IMG_8005", "lakoter", "Fehér geometrikus dekorfestés szürke falon"),
    ("IMG_2146", "lakoter", "Fekete keretes üvegfal, tolóajtóval elválasztva"),
    ("IMG_2143", "lakoter", "Az üvegfal a nappali felől"),
    ("IMG_2144", "lakoter", "Az üvegfal parkettával, a munka végén"),
    ("IMG_5180", "lakoter", "Étkező a galéria fekete szerkezete alatt"),
    ("IMG_4642", "lakoter", "Galéria beépítése: acélszerkezet és gipszkarton"),
    ("IMG_1221", "lakoter", "Fahatású falburkolat rejtett LED-világítással"),
    ("IMG_1228", "lakoter", "Ugyanaz a fal teljes szélességben"),
    ("IMG_1223", "lakoter", "A nappali a beépített bútorral, átadás előtt"),
    ("IMG_9004", "lakoter", "Üvegtégla fal sárga kerettel"),
    ("IMG_9005", "lakoter", "Az üvegtégla fal a másik oldalról"),
    ("IMG_7523", "lakoter", "Tetőtéri ablak okker falban, kész állapotban"),
    ("IMG_6694", "lakoter", "Fa burkolatú lépcső a felújítás után"),
    ("IMG_7556", "lakoter", "Nagy szoba új laminált padlóval, festés után"),
    ("IMG_7872", "lakoter", "Szürkére festett fal és új padló"),
    ("IMG_7873", "lakoter", "Ugyanaz a szoba a másik sarokból"),
    ("IMG_1234", "lakoter", "Kétszínű falfestés éles színhatárral"),
    ("IMG_6622", "lakoter", "Fotótapéta felragasztása egy nappaliban"),
    ("IMG_6634", "lakoter", "Mosó- és szárítógép egymásra építése, gépészettel"),
    ("IMG_5192", "lakoter", "Szoba felújított ajtóval, festés után"),

    # ── Burkolás, kiosztás ───────────────────────────────────────────────
    ("IMG_0872", "burkolas", "Padlólap kiosztás keresztekkel, mielőtt egy lap is fixen állna"),
    ("IMG_1858", "burkolas", "Fal teljes kiosztása burkolókeresztekkel"),
    ("IMG_5496", "burkolas", "Metrócsempe lézervonalhoz igazítva"),
    ("IMG_5494", "burkolas", "A kész metrócsempe fal, kötésben rakva"),
    ("IMG_9227", "burkolas", "Padlóburkolás közben, keresztekkel kiékelve"),
    ("IMG_9819", "burkolas", "Fahatású padlólap fugázás után"),
    ("IMG_9820", "burkolas", "A padlólapok illesztése közelről"),
    ("IMG_9614", "burkolas", "Folyosó fahatású lapokkal, hosszirányban rakva"),
    ("IMG_9617", "burkolas", "A folyosó burkolata a szoba felé"),
    ("IMG_7555", "burkolas", "Padlólap és belső ajtó találkozása"),
    ("IMG_0764", "burkolas", "Nagyformátumú padlólap egy üres szobában"),
    ("IMG_1004", "burkolas", "Fehér padlóburkolat, minimális fugával"),
    ("IMG_6296", "burkolas", "Burkolás előkészítése: lapok bemérése a helyszínen"),
    ("IMG_8767", "burkolas", "Burkolás megkezdése a wc körül"),

    # ── Bontás, előkészítés ──────────────────────────────────────────────
    ("IMG_1792", "elotte-utana", "Fürdőszoba a bontás után, csupasz falazattal"),
    ("IMG_1793", "elotte-utana", "Ugyanaz a helyiség az ablak felől"),
    ("IMG_1794", "elotte-utana", "A csupasz fal a burkolás előtt"),
    ("IMG_1795", "elotte-utana", "Régi fürdő bontás közben"),
    ("IMG_1765", "elotte-utana", "A régi fürdő, ahogy átvettük"),
    ("IMG_1270", "elotte-utana", "Penészes falfelület a leverés előtt"),
    ("IMG_1271", "elotte-utana", "Ugyanaz a fal az ajtó felől"),
    ("IMG_9217", "elotte-utana", "Lekapart falfelület, gépészeti kiállásokkal"),
    ("IMG_6705", "elotte-utana", "Falbontás után, a törmelék elszállítása előtt"),
    ("IMG_9151", "elotte-utana", "Áthidaló beépítése egy megnyitott falba"),
    ("IMG_1809", "elotte-utana", "Friss aljzat egy folyosón"),
    ("IMG_1852", "elotte-utana", "Sarokerősítés, glettelés előkészítése"),
    ("IMG_1956", "elotte-utana", "Aljzat előkészítése burkolás előtt"),
    ("IMG_5453", "elotte-utana", "Vízszigetelés a padlón, burkolás előtt"),
    ("IMG_5454", "elotte-utana", "Ugyanaz a helyiség a szigetelés után"),
    ("IMG_5455", "elotte-utana", "Szigetelt aljzat egy szobában"),
    ("IMG_5495", "elotte-utana", "Fürdő gépészete a csempézés megkezdésekor"),
    ("IMG_5500", "elotte-utana", "Víz- és fűtésvezetékek a csempe mögött"),
    ("IMG_3372", "elotte-utana", "Légtechnika vezetése a falban"),
    ("IMG_9382", "elotte-utana", "Zuhanytálca körüli vízszigetelés"),
    ("IMG_9224", "elotte-utana", "Glettelt fal csiszolás előtt"),
    ("IMG_6632", "elotte-utana", "Glettelés állványról, két emberrel"),
    ("IMG_7494", "elotte-utana", "Tetőtéri ablak beépítése, glettelés közben"),
    ("IMG_7496", "elotte-utana", "A beépített ablak kávájának kialakítása"),
    ("IMG_7504", "elotte-utana", "A káva glettelése festés előtt"),
    ("IMG_0419", "elotte-utana", "Gipszkarton szerkezet és lépcső, szerelés közben"),
    ("c777d0ba-d183-46f5-9fb3-abd3e5cad702", "elotte-utana", "Régi csempe bontása kézi géppel"),
    ("IMG_7685", "elotte-utana", "Homlokzati falszakasz a munkakezdés előtt"),
    ("IMG_8120", "elotte-utana", "Lábazat kőburkolása egy homlokzaton"),
    ("IMG_8121", "elotte-utana", "A lábazat bontása és tisztítása"),
    ("IMG_8127", "elotte-utana", "Szigetelő bevonat felhordása a lábazatra"),
    ("IMG_8152", "elotte-utana", "A kész lábazat visszaépítve"),
    ("IMG_6675", "elotte-utana", "Betonozott járda egy kert felé vezető szakaszon"),
    ("IMG_6676", "elotte-utana", "Bontás gépi vésővel, kültéren"),
    ("IMG_1869", "elotte-utana", "Alaprajz egy lakáshoz, kivitelezés előtt"),
]

# A hero kontaktmásolatába kerülő öt kép.
KIEMELT = ["IMG_6588", "IMG_1766", "IMG_0872", "IMG_7569", "IMG_9611"]

# A galéria-oldalról letöltött, de a site-ra NEM került képek. Már a
# public/ mappából is törölve vannak, itt csak a nyoma marad:
#   891C68D2-…  a logó (ebből lett kivágva a /public/logo-mark.png)
#   IMG_7956    a névjegykártya (forrás a data/kontakt.ts fejlécében)
#   IMG_5902    egy letöltött konyhavilágítási infografika — az egyetlen fájl
#               a galériájukban, ami nem a saját munkájukról készült fotó
KIHAGYVA = {
    "891C68D2-0014-4105-AAF1-C0B62E124A33": "logó",
    "IMG_7956": "névjegykártya",
    "IMG_5902": "letöltött infografika, nem saját fotó",
}

CIMKEK = [
    ("furdoszoba", "Fürdőszoba"),
    ("konyha", "Konyha"),
    ("lakoter", "Lakótér, festés"),
    ("burkolas", "Burkolás, kiosztás"),
    ("elotte-utana", "Bontás, előkészítés"),
]

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = {
    os.path.splitext(x)[0]: x
    for x in os.listdir(os.path.join(ROOT, "public", "munkak"))
    if x.lower().endswith((".webp", ".jpeg", ".jpg", ".png"))
}

seen = set()
for f, _, _ in E:
    assert f not in seen, "duplicate " + f
    seen.add(f)

missing = [f for f, _, _ in E if f not in files]
unlisted = [k for k in files if k not in seen and k not in KIHAGYVA]
badcat = [f for f, k, _ in E if k not in dict(CIMKEK)]
badkiemelt = [k for k in KIEMELT if k not in seen]

print("hiányzó fájl :", missing)
print("nem listázott:", unlisted)
print("rossz kat.   :", badcat)
print("rossz kiemelt:", badkiemelt)
print("összesen     :", len(E))

if missing or badcat or badkiemelt:
    raise SystemExit("nem generálok hibás listából")

HEAD = '''/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 4/5.  Photography.
  ════════════════════════════════════════════════════════════════════════════

  THEIR PHOTOS OR NO PHOTOS. Never stock.

  Mind a %d kép a cég saját fotógalériájából származik
  (lakasfelujitas-trombitasokkal3.webnode.hu/fotogaleria, lementve 2026-08-27).
  Telefonnal készültek, munka közben — és pontosan ezért működnek: a látogató a
  munkát nézi, nem a fotózást. A régi oldal szöveges részein Pexels-stockfotók
  ültek; azok közül egy sem került át ide.

  Szándékosan kimaradt a galériából: a logó, a névjegykártya és egy letöltött
  konyhavilágítási infografika — egyik sem a saját munkájukról készült fotó.

  EZT A FÁJLT GÉP ÍRJA. A forrás a tools/build_galeria.py leképezése; ott kell
  szerkeszteni, majd `python tools/build_galeria.py` és kész. Így a feliratok és
  a fájlnevek nem csúszhatnak el egymástól.
*/

export type Kategoria = %s;

export const kategoriaCimkek: Record<Kategoria, string> = {
%s};

export interface GaleriaElem {
  id: string;
  /** Lightbox caption. Say what the job was and where. */
  cimke: string;
  kategoria: Kategoria;
  /** e.g. "/munkak/munka-01.jpg". Undefined → labelled placeholder. */
  src?: string;
  /** A rács és a kontaktmásolat ezt kéri: 720 px-es változat a thumb/ alól.
      A lightbox marad a `src`-en. Lásd tools/resize_photos.py. */
  thumb?: string;
  alt?: string;
  /** The five strongest shots — these fill the hero contact sheet. */
  kiemelt?: boolean;
}

export const galeriaElemek: GaleriaElem[] = [
''' % (
    len(E),
    " | ".join('"%s"' % k for k, _ in CIMKEK),
    "".join('  "%s": "%s",\n' % (k, v) for k, v in CIMKEK),
)

# Körkörös keverés kategóriák között.
#
# Kategóriánként csoportosítva a kezdőlapi ízelítő első öt képe mind ugyanabból
# a zöld fürdőszobából jött — úgy nézett ki, mintha egyetlen munkájuk lenne. Így
# a lista bármelyik eleje vegyes marad, a szűrőn belüli sorrend pedig nem sérül.
def interleave(items, cats):
    buckets = {c: [x for x in items if x[1] == c] for c in cats}
    out = []
    while any(buckets.values()):
        for c in cats:
            if buckets[c]:
                out.append(buckets[c].pop(0))
    return out

E = interleave(E, [k for k, _ in CIMKEK])

rows = []
for f, kat, cim in E:
    src = "/munkak/" + files[f]
    thumb = "/munkak/thumb/" + f + ".webp"
    assert os.path.exists(os.path.join(ROOT, "public", thumb.lstrip("/").replace("/", os.sep))), thumb
    kiem = ", kiemelt: true" if f in KIEMELT else ""
    rows.append(
        '  { id: "%s", cimke: "%s", kategoria: "%s", src: "%s", thumb: "%s"%s },'
        % (f, cim, kat, src, thumb, kiem)
    )

TAIL = '''];

/** The hero contact sheet takes these. Five is the right number. */
export const kiemeltMunkak = galeriaElemek.filter((e) => e.kiemelt).slice(0, 5);
'''

out = HEAD + "\n".join(rows) + "\n" + TAIL
io.open(os.path.join(ROOT, "data", "galeria.ts"), "w", encoding="utf-8", newline="\n").write(out)
print("data/galeria.ts kiírva")
