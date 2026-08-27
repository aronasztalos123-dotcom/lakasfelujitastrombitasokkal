/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 4/5.  Photography.
  ════════════════════════════════════════════════════════════════════════════

  THEIR PHOTOS OR NO PHOTOS. Never stock.

  Mind a 113 kép a cég saját fotógalériájából származik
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

export type Kategoria = "furdoszoba" | "konyha" | "lakoter" | "burkolas" | "elotte-utana";

export const kategoriaCimkek: Record<Kategoria, string> = {
  "furdoszoba": "Fürdőszoba",
  "konyha": "Konyha",
  "lakoter": "Lakótér, festés",
  "burkolas": "Burkolás, kiosztás",
  "elotte-utana": "Bontás, előkészítés",
};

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
  { id: "IMG_1766", cimke: "Zöld csempés fürdőszoba, fa pulttal és beépített mosógéppel", kategoria: "furdoszoba", src: "/munkak/IMG_1766.webp", thumb: "/munkak/thumb/IMG_1766.webp", kiemelt: true },
  { id: "IMG_5179", cimke: "Fekete konyha tömörfa munkalappal, halszálka parkettán", kategoria: "konyha", src: "/munkak/IMG_5179.webp", thumb: "/munkak/thumb/IMG_5179.webp" },
  { id: "IMG_7569", cimke: "Nappali szárnyas ablakokkal, a felújítás után", kategoria: "lakoter", src: "/munkak/IMG_7569.webp", thumb: "/munkak/thumb/IMG_7569.webp", kiemelt: true },
  { id: "IMG_0872", cimke: "Padlólap kiosztás keresztekkel, mielőtt egy lap is fixen állna", kategoria: "burkolas", src: "/munkak/IMG_0872.webp", thumb: "/munkak/thumb/IMG_0872.webp", kiemelt: true },
  { id: "IMG_1792", cimke: "Fürdőszoba a bontás után, csupasz falazattal", kategoria: "elotte-utana", src: "/munkak/IMG_1792.webp", thumb: "/munkak/thumb/IMG_1792.webp" },
  { id: "IMG_1767", cimke: "Ugyanaz a fürdő a mosdó felől, tükörrel", kategoria: "furdoszoba", src: "/munkak/IMG_1767.webp", thumb: "/munkak/thumb/IMG_1767.webp" },
  { id: "IMG_6588", cimke: "Konyha és nappali egybenyitva, pultbárral", kategoria: "konyha", src: "/munkak/IMG_6588.webp", thumb: "/munkak/thumb/IMG_6588.webp", kiemelt: true },
  { id: "IMG_6589", cimke: "Hálószoba a kétszárnyú ajtón át", kategoria: "lakoter", src: "/munkak/IMG_6589.webp", thumb: "/munkak/thumb/IMG_6589.webp" },
  { id: "IMG_1858", cimke: "Fal teljes kiosztása burkolókeresztekkel", kategoria: "burkolas", src: "/munkak/IMG_1858.webp", thumb: "/munkak/thumb/IMG_1858.webp" },
  { id: "IMG_1793", cimke: "Ugyanaz a helyiség az ablak felől", kategoria: "elotte-utana", src: "/munkak/IMG_1793.webp", thumb: "/munkak/thumb/IMG_1793.webp" },
  { id: "IMG_2252", cimke: "Kád a zöld csempe és a mintás padlólap találkozásánál", kategoria: "furdoszoba", src: "/munkak/IMG_2252.webp", thumb: "/munkak/thumb/IMG_2252.webp" },
  { id: "IMG_1745", cimke: "Fehér konyhasziget bárszékekkel, kerti kilátással", kategoria: "konyha", src: "/munkak/IMG_1745.webp", thumb: "/munkak/thumb/IMG_1745.webp" },
  { id: "IMG_8381", cimke: "Hálószoba kék lábazatfestéssel, felújított parkettán", kategoria: "lakoter", src: "/munkak/IMG_8381.webp", thumb: "/munkak/thumb/IMG_8381.webp" },
  { id: "IMG_5496", cimke: "Metrócsempe lézervonalhoz igazítva", kategoria: "burkolas", src: "/munkak/IMG_5496.webp", thumb: "/munkak/thumb/IMG_5496.webp" },
  { id: "IMG_1794", cimke: "A csupasz fal a burkolás előtt", kategoria: "elotte-utana", src: "/munkak/IMG_1794.webp", thumb: "/munkak/thumb/IMG_1794.webp" },
  { id: "IMG_2251", cimke: "Zuhanyfal és kád, ablak melletti burkolással", kategoria: "furdoszoba", src: "/munkak/IMG_2251.webp", thumb: "/munkak/thumb/IMG_2251.webp" },
  { id: "IMG_1744", cimke: "Ugyanaz a konyha a beépített sütő felől", kategoria: "konyha", src: "/munkak/IMG_1744.webp", thumb: "/munkak/thumb/IMG_1744.webp" },
  { id: "IMG_8383", cimke: "Dolgozósarok beépített asztallal, kék falszakasszal", kategoria: "lakoter", src: "/munkak/IMG_8383.webp", thumb: "/munkak/thumb/IMG_8383.webp" },
  { id: "IMG_5494", cimke: "A kész metrócsempe fal, kötésben rakva", kategoria: "burkolas", src: "/munkak/IMG_5494.webp", thumb: "/munkak/thumb/IMG_5494.webp" },
  { id: "IMG_1795", cimke: "Régi fürdő bontás közben", kategoria: "elotte-utana", src: "/munkak/IMG_1795.webp", thumb: "/munkak/thumb/IMG_1795.webp" },
  { id: "IMG_2253", cimke: "Fűtött törölközőszárító a zöld falon, geometrikus padlóval", kategoria: "furdoszoba", src: "/munkak/IMG_2253.webp", thumb: "/munkak/thumb/IMG_2253.webp" },
  { id: "IMG_1743", cimke: "A konyhasziget és a pult találkozása", kategoria: "konyha", src: "/munkak/IMG_1743.webp", thumb: "/munkak/thumb/IMG_1743.webp" },
  { id: "IMG_8005", cimke: "Fehér geometrikus dekorfestés szürke falon", kategoria: "lakoter", src: "/munkak/IMG_8005.webp", thumb: "/munkak/thumb/IMG_8005.webp" },
  { id: "IMG_9227", cimke: "Padlóburkolás közben, keresztekkel kiékelve", kategoria: "burkolas", src: "/munkak/IMG_9227.webp", thumb: "/munkak/thumb/IMG_9227.webp" },
  { id: "IMG_1765", cimke: "A régi fürdő, ahogy átvettük", kategoria: "elotte-utana", src: "/munkak/IMG_1765.webp", thumb: "/munkak/thumb/IMG_1765.webp" },
  { id: "IMG_1868", cimke: "Ugyanennek a fürdőnek a látványterve, kivitelezés előtt", kategoria: "furdoszoba", src: "/munkak/IMG_1868.webp", thumb: "/munkak/thumb/IMG_1868.webp" },
  { id: "IMG_6591", cimke: "Világos konyha rejtett pultvilágítással", kategoria: "konyha", src: "/munkak/IMG_6591.webp", thumb: "/munkak/thumb/IMG_6591.webp" },
  { id: "IMG_2146", cimke: "Fekete keretes üvegfal, tolóajtóval elválasztva", kategoria: "lakoter", src: "/munkak/IMG_2146.webp", thumb: "/munkak/thumb/IMG_2146.webp" },
  { id: "IMG_9819", cimke: "Fahatású padlólap fugázás után", kategoria: "burkolas", src: "/munkak/IMG_9819.webp", thumb: "/munkak/thumb/IMG_9819.webp" },
  { id: "IMG_1270", cimke: "Penészes falfelület a leverés előtt", kategoria: "elotte-utana", src: "/munkak/IMG_1270.webp", thumb: "/munkak/thumb/IMG_1270.webp" },
  { id: "IMG_9611", cimke: "Fahatású csempeburkolat és trópusmintás tapéta egy mosdóban", kategoria: "furdoszoba", src: "/munkak/IMG_9611.webp", thumb: "/munkak/thumb/IMG_9611.webp", kiemelt: true },
  { id: "IMG_6590", cimke: "Konyha és étkező boltív alatt", kategoria: "konyha", src: "/munkak/IMG_6590.webp", thumb: "/munkak/thumb/IMG_6590.webp" },
  { id: "IMG_2143", cimke: "Az üvegfal a nappali felől", kategoria: "lakoter", src: "/munkak/IMG_2143.webp", thumb: "/munkak/thumb/IMG_2143.webp" },
  { id: "IMG_9820", cimke: "A padlólapok illesztése közelről", kategoria: "burkolas", src: "/munkak/IMG_9820.webp", thumb: "/munkak/thumb/IMG_9820.webp" },
  { id: "IMG_1271", cimke: "Ugyanaz a fal az ajtó felől", kategoria: "elotte-utana", src: "/munkak/IMG_1271.webp", thumb: "/munkak/thumb/IMG_1271.webp" },
  { id: "IMG_9609", cimke: "A fahatású burkolat kész falszakasza, beépített tartállyal", kategoria: "furdoszoba", src: "/munkak/IMG_9609.webp", thumb: "/munkak/thumb/IMG_9609.webp" },
  { id: "IMG_1980", cimke: "Geometrikus hátfal és fekete munkalap, konnektorkiosztással", kategoria: "konyha", src: "/munkak/IMG_1980.webp", thumb: "/munkak/thumb/IMG_1980.webp" },
  { id: "IMG_2144", cimke: "Az üvegfal parkettával, a munka végén", kategoria: "lakoter", src: "/munkak/IMG_2144.webp", thumb: "/munkak/thumb/IMG_2144.webp" },
  { id: "IMG_9614", cimke: "Folyosó fahatású lapokkal, hosszirányban rakva", kategoria: "burkolas", src: "/munkak/IMG_9614.webp", thumb: "/munkak/thumb/IMG_9614.webp" },
  { id: "IMG_9217", cimke: "Lekapart falfelület, gépészeti kiállásokkal", kategoria: "elotte-utana", src: "/munkak/IMG_9217.webp", thumb: "/munkak/thumb/IMG_9217.webp" },
  { id: "IMG_9497", cimke: "A fahatású lapok sarokillesztése, ragasztás közben", kategoria: "furdoszoba", src: "/munkak/IMG_9497.webp", thumb: "/munkak/thumb/IMG_9497.webp" },
  { id: "IMG_7566", cimke: "Ugyanaz a hátfal a felsőszekrények alatt", kategoria: "konyha", src: "/munkak/IMG_7566.webp", thumb: "/munkak/thumb/IMG_7566.webp" },
  { id: "IMG_5180", cimke: "Étkező a galéria fekete szerkezete alatt", kategoria: "lakoter", src: "/munkak/IMG_5180.webp", thumb: "/munkak/thumb/IMG_5180.webp" },
  { id: "IMG_9617", cimke: "A folyosó burkolata a szoba felé", kategoria: "burkolas", src: "/munkak/IMG_9617.webp", thumb: "/munkak/thumb/IMG_9617.webp" },
  { id: "IMG_6705", cimke: "Falbontás után, a törmelék elszállítása előtt", kategoria: "elotte-utana", src: "/munkak/IMG_6705.webp", thumb: "/munkak/thumb/IMG_6705.webp" },
  { id: "IMG_9498", cimke: "Lapok sorról sorra, a kiosztás szerint", kategoria: "furdoszoba", src: "/munkak/IMG_9498.webp", thumb: "/munkak/thumb/IMG_9498.webp" },
  { id: "IMG_1985", cimke: "A geometrikus falfestés sarokba fordulása, sötét padlóval", kategoria: "konyha", src: "/munkak/IMG_1985.webp", thumb: "/munkak/thumb/IMG_1985.webp" },
  { id: "IMG_4642", cimke: "Galéria beépítése: acélszerkezet és gipszkarton", kategoria: "lakoter", src: "/munkak/IMG_4642.webp", thumb: "/munkak/thumb/IMG_4642.webp" },
  { id: "IMG_7555", cimke: "Padlólap és belső ajtó találkozása", kategoria: "burkolas", src: "/munkak/IMG_7555.webp", thumb: "/munkak/thumb/IMG_7555.webp" },
  { id: "IMG_9151", cimke: "Áthidaló beépítése egy megnyitott falba", kategoria: "elotte-utana", src: "/munkak/IMG_9151.webp", thumb: "/munkak/thumb/IMG_9151.webp" },
  { id: "IMG_9494", cimke: "Vízszintezés burkolás közben", kategoria: "furdoszoba", src: "/munkak/IMG_9494.webp", thumb: "/munkak/thumb/IMG_9494.webp" },
  { id: "IMG_1984", cimke: "A hátfal részlete a beépített készülék mellett", kategoria: "konyha", src: "/munkak/IMG_1984.webp", thumb: "/munkak/thumb/IMG_1984.webp" },
  { id: "IMG_1221", cimke: "Fahatású falburkolat rejtett LED-világítással", kategoria: "lakoter", src: "/munkak/IMG_1221.webp", thumb: "/munkak/thumb/IMG_1221.webp" },
  { id: "IMG_0764", cimke: "Nagyformátumú padlólap egy üres szobában", kategoria: "burkolas", src: "/munkak/IMG_0764.webp", thumb: "/munkak/thumb/IMG_0764.webp" },
  { id: "IMG_1809", cimke: "Friss aljzat egy folyosón", kategoria: "elotte-utana", src: "/munkak/IMG_1809.webp", thumb: "/munkak/thumb/IMG_1809.webp" },
  { id: "IMG_9381", cimke: "Ahol a csempe és a tapéta összeér: éles vonal, takaróléc nélkül", kategoria: "furdoszoba", src: "/munkak/IMG_9381.webp", thumb: "/munkak/thumb/IMG_9381.webp" },
  { id: "IMG_1377", cimke: "Mintás konyhai csempesáv felrakás közben", kategoria: "konyha", src: "/munkak/IMG_1377.webp", thumb: "/munkak/thumb/IMG_1377.webp" },
  { id: "IMG_1228", cimke: "Ugyanaz a fal teljes szélességben", kategoria: "lakoter", src: "/munkak/IMG_1228.webp", thumb: "/munkak/thumb/IMG_1228.webp" },
  { id: "IMG_1004", cimke: "Fehér padlóburkolat, minimális fugával", kategoria: "burkolas", src: "/munkak/IMG_1004.webp", thumb: "/munkak/thumb/IMG_1004.webp" },
  { id: "IMG_1852", cimke: "Sarokerősítés, glettelés előkészítése", kategoria: "elotte-utana", src: "/munkak/IMG_1852.webp", thumb: "/munkak/thumb/IMG_1852.webp" },
  { id: "IMG_1937", cimke: "Metrócsempés fürdő, előfalazott tartállyal", kategoria: "furdoszoba", src: "/munkak/IMG_1937.webp", thumb: "/munkak/thumb/IMG_1937.webp" },
  { id: "IMG_1381", cimke: "A mintás sáv vízszintezése", kategoria: "konyha", src: "/munkak/IMG_1381.webp", thumb: "/munkak/thumb/IMG_1381.webp" },
  { id: "IMG_1223", cimke: "A nappali a beépített bútorral, átadás előtt", kategoria: "lakoter", src: "/munkak/IMG_1223.webp", thumb: "/munkak/thumb/IMG_1223.webp" },
  { id: "IMG_6296", cimke: "Burkolás előkészítése: lapok bemérése a helyszínen", kategoria: "burkolas", src: "/munkak/IMG_6296.webp", thumb: "/munkak/thumb/IMG_6296.webp" },
  { id: "IMG_1956", cimke: "Aljzat előkészítése burkolás előtt", kategoria: "elotte-utana", src: "/munkak/IMG_1956.webp", thumb: "/munkak/thumb/IMG_1956.webp" },
  { id: "IMG_2021", cimke: "Fehér mozaikpadló és metrócsempe egy belső fürdőben", kategoria: "furdoszoba", src: "/munkak/IMG_2021.webp", thumb: "/munkak/thumb/IMG_2021.webp" },
  { id: "IMG_8391", cimke: "Konyha kék lábazatfestéssel, a folyosó felé megnyitva", kategoria: "konyha", src: "/munkak/IMG_8391.webp", thumb: "/munkak/thumb/IMG_8391.webp" },
  { id: "IMG_9004", cimke: "Üvegtégla fal sárga kerettel", kategoria: "lakoter", src: "/munkak/IMG_9004.webp", thumb: "/munkak/thumb/IMG_9004.webp" },
  { id: "IMG_8767", cimke: "Burkolás megkezdése a wc körül", kategoria: "burkolas", src: "/munkak/IMG_8767.webp", thumb: "/munkak/thumb/IMG_8767.webp" },
  { id: "IMG_5453", cimke: "Vízszigetelés a padlón, burkolás előtt", kategoria: "elotte-utana", src: "/munkak/IMG_5453.webp", thumb: "/munkak/thumb/IMG_5453.webp" },
  { id: "IMG_2023", cimke: "Wc és mosdó beépítése a burkolás után", kategoria: "furdoszoba", src: "/munkak/IMG_2023.webp", thumb: "/munkak/thumb/IMG_2023.webp" },
  { id: "IMG_9005", cimke: "Az üvegtégla fal a másik oldalról", kategoria: "lakoter", src: "/munkak/IMG_9005.webp", thumb: "/munkak/thumb/IMG_9005.webp" },
  { id: "IMG_5454", cimke: "Ugyanaz a helyiség a szigetelés után", kategoria: "elotte-utana", src: "/munkak/IMG_5454.webp", thumb: "/munkak/thumb/IMG_5454.webp" },
  { id: "IMG_1761", cimke: "Fürdő felülnézetből: fa pult, zöld csempe, mintás padló", kategoria: "furdoszoba", src: "/munkak/IMG_1761.webp", thumb: "/munkak/thumb/IMG_1761.webp" },
  { id: "IMG_7523", cimke: "Tetőtéri ablak okker falban, kész állapotban", kategoria: "lakoter", src: "/munkak/IMG_7523.webp", thumb: "/munkak/thumb/IMG_7523.webp" },
  { id: "IMG_5455", cimke: "Szigetelt aljzat egy szobában", kategoria: "elotte-utana", src: "/munkak/IMG_5455.webp", thumb: "/munkak/thumb/IMG_5455.webp" },
  { id: "IMG_5190", cimke: "Beépített kád, bézs nagyformátumú burkolattal", kategoria: "furdoszoba", src: "/munkak/IMG_5190.webp", thumb: "/munkak/thumb/IMG_5190.webp" },
  { id: "IMG_6694", cimke: "Fa burkolatú lépcső a felújítás után", kategoria: "lakoter", src: "/munkak/IMG_6694.webp", thumb: "/munkak/thumb/IMG_6694.webp" },
  { id: "IMG_5495", cimke: "Fürdő gépészete a csempézés megkezdésekor", kategoria: "elotte-utana", src: "/munkak/IMG_5495.webp", thumb: "/munkak/thumb/IMG_5495.webp" },
  { id: "IMG_7568", cimke: "Zuhanykabin és szabadon álló kád egy térben", kategoria: "furdoszoba", src: "/munkak/IMG_7568.webp", thumb: "/munkak/thumb/IMG_7568.webp" },
  { id: "IMG_7556", cimke: "Nagy szoba új laminált padlóval, festés után", kategoria: "lakoter", src: "/munkak/IMG_7556.webp", thumb: "/munkak/thumb/IMG_7556.webp" },
  { id: "IMG_5500", cimke: "Víz- és fűtésvezetékek a csempe mögött", kategoria: "elotte-utana", src: "/munkak/IMG_5500.webp", thumb: "/munkak/thumb/IMG_5500.webp" },
  { id: "IMG_9612", cimke: "Zuhanykabin szürke nagyformátumú lapokkal", kategoria: "furdoszoba", src: "/munkak/IMG_9612.webp", thumb: "/munkak/thumb/IMG_9612.webp" },
  { id: "IMG_7872", cimke: "Szürkére festett fal és új padló", kategoria: "lakoter", src: "/munkak/IMG_7872.webp", thumb: "/munkak/thumb/IMG_7872.webp" },
  { id: "IMG_3372", cimke: "Légtechnika vezetése a falban", kategoria: "elotte-utana", src: "/munkak/IMG_3372.webp", thumb: "/munkak/thumb/IMG_3372.webp" },
  { id: "IMG_9228", cimke: "Csempefal mozaik dekorsávval", kategoria: "furdoszoba", src: "/munkak/IMG_9228.webp", thumb: "/munkak/thumb/IMG_9228.webp" },
  { id: "IMG_7873", cimke: "Ugyanaz a szoba a másik sarokból", kategoria: "lakoter", src: "/munkak/IMG_7873.webp", thumb: "/munkak/thumb/IMG_7873.webp" },
  { id: "IMG_9382", cimke: "Zuhanytálca körüli vízszigetelés", kategoria: "elotte-utana", src: "/munkak/IMG_9382.webp", thumb: "/munkak/thumb/IMG_9382.webp" },
  { id: "IMG_8768", cimke: "Nagyformátumú lapok a fürdő teljes falán", kategoria: "furdoszoba", src: "/munkak/IMG_8768.webp", thumb: "/munkak/thumb/IMG_8768.webp" },
  { id: "IMG_1234", cimke: "Kétszínű falfestés éles színhatárral", kategoria: "lakoter", src: "/munkak/IMG_1234.webp", thumb: "/munkak/thumb/IMG_1234.webp" },
  { id: "IMG_9224", cimke: "Glettelt fal csiszolás előtt", kategoria: "elotte-utana", src: "/munkak/IMG_9224.webp", thumb: "/munkak/thumb/IMG_9224.webp" },
  { id: "IMG_1619", cimke: "Nagyformátumú fehér falburkolat, minimális fugával", kategoria: "furdoszoba", src: "/munkak/IMG_1619.webp", thumb: "/munkak/thumb/IMG_1619.webp" },
  { id: "IMG_6622", cimke: "Fotótapéta felragasztása egy nappaliban", kategoria: "lakoter", src: "/munkak/IMG_6622.webp", thumb: "/munkak/thumb/IMG_6622.webp" },
  { id: "IMG_6632", cimke: "Glettelés állványról, két emberrel", kategoria: "elotte-utana", src: "/munkak/IMG_6632.webp", thumb: "/munkak/thumb/IMG_6632.webp" },
  { id: "IMG_1003", cimke: "Fekete-fehér csempesáv egy fürdőszobában", kategoria: "furdoszoba", src: "/munkak/IMG_1003.webp", thumb: "/munkak/thumb/IMG_1003.webp" },
  { id: "IMG_6634", cimke: "Mosó- és szárítógép egymásra építése, gépészettel", kategoria: "lakoter", src: "/munkak/IMG_6634.webp", thumb: "/munkak/thumb/IMG_6634.webp" },
  { id: "IMG_7494", cimke: "Tetőtéri ablak beépítése, glettelés közben", kategoria: "elotte-utana", src: "/munkak/IMG_7494.webp", thumb: "/munkak/thumb/IMG_7494.webp" },
  { id: "IMG_1898", cimke: "Csempézés közben, a fa pult beépítése előtt", kategoria: "furdoszoba", src: "/munkak/IMG_1898.webp", thumb: "/munkak/thumb/IMG_1898.webp" },
  { id: "IMG_5192", cimke: "Szoba felújított ajtóval, festés után", kategoria: "lakoter", src: "/munkak/IMG_5192.webp", thumb: "/munkak/thumb/IMG_5192.webp" },
  { id: "IMG_7496", cimke: "A beépített ablak kávájának kialakítása", kategoria: "elotte-utana", src: "/munkak/IMG_7496.webp", thumb: "/munkak/thumb/IMG_7496.webp" },
  { id: "IMG_6624", cimke: "Mintás dekorcsempe felrakása, méretre vágás közben", kategoria: "furdoszoba", src: "/munkak/IMG_6624.webp", thumb: "/munkak/thumb/IMG_6624.webp" },
  { id: "IMG_7504", cimke: "A káva glettelése festés előtt", kategoria: "elotte-utana", src: "/munkak/IMG_7504.webp", thumb: "/munkak/thumb/IMG_7504.webp" },
  { id: "IMG_9440", cimke: "Vakolatjavítás a burkolás előtt", kategoria: "furdoszoba", src: "/munkak/IMG_9440.webp", thumb: "/munkak/thumb/IMG_9440.webp" },
  { id: "IMG_0419", cimke: "Gipszkarton szerkezet és lépcső, szerelés közben", kategoria: "elotte-utana", src: "/munkak/IMG_0419.webp", thumb: "/munkak/thumb/IMG_0419.webp" },
  { id: "c777d0ba-d183-46f5-9fb3-abd3e5cad702", cimke: "Régi csempe bontása kézi géppel", kategoria: "elotte-utana", src: "/munkak/c777d0ba-d183-46f5-9fb3-abd3e5cad702.webp", thumb: "/munkak/thumb/c777d0ba-d183-46f5-9fb3-abd3e5cad702.webp" },
  { id: "IMG_7685", cimke: "Homlokzati falszakasz a munkakezdés előtt", kategoria: "elotte-utana", src: "/munkak/IMG_7685.webp", thumb: "/munkak/thumb/IMG_7685.webp" },
  { id: "IMG_8120", cimke: "Lábazat kőburkolása egy homlokzaton", kategoria: "elotte-utana", src: "/munkak/IMG_8120.webp", thumb: "/munkak/thumb/IMG_8120.webp" },
  { id: "IMG_8121", cimke: "A lábazat bontása és tisztítása", kategoria: "elotte-utana", src: "/munkak/IMG_8121.webp", thumb: "/munkak/thumb/IMG_8121.webp" },
  { id: "IMG_8127", cimke: "Szigetelő bevonat felhordása a lábazatra", kategoria: "elotte-utana", src: "/munkak/IMG_8127.webp", thumb: "/munkak/thumb/IMG_8127.webp" },
  { id: "IMG_8152", cimke: "A kész lábazat visszaépítve", kategoria: "elotte-utana", src: "/munkak/IMG_8152.webp", thumb: "/munkak/thumb/IMG_8152.webp" },
  { id: "IMG_6675", cimke: "Betonozott járda egy kert felé vezető szakaszon", kategoria: "elotte-utana", src: "/munkak/IMG_6675.webp", thumb: "/munkak/thumb/IMG_6675.webp" },
  { id: "IMG_6676", cimke: "Bontás gépi vésővel, kültéren", kategoria: "elotte-utana", src: "/munkak/IMG_6676.webp", thumb: "/munkak/thumb/IMG_6676.webp" },
  { id: "IMG_1869", cimke: "Alaprajz egy lakáshoz, kivitelezés előtt", kategoria: "elotte-utana", src: "/munkak/IMG_1869.webp", thumb: "/munkak/thumb/IMG_1869.webp" },
];

/** The hero contact sheet takes these. Five is the right number. */
export const kiemeltMunkak = galeriaElemek.filter((e) => e.kiemelt).slice(0, 5);
