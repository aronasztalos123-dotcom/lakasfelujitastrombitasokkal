# Style lock — Lakásfelújítás Trombitásokkal

A `_TEMPLATE` architektúrája, saját koncepcióval. Az `AGENTS.md` maga mondja ki,
hogy egy belsős szakma („a joiner, a painter, an interior specialist") nem
hex-cserét érdemel, hanem saját koncepciót — ez az.

Ami a sablonból változatlan: a szakaszsorrend, a mozgásrendszer, a
`components/` szerkezete, a `data/` felosztás, a 2 px-es sarok és a
gomb-pirula, a kontaktmásolat és a súlyugrás mint két hordozó eszköz.

---

## Koncepció — „Kiosztás"

Mielőtt egy burkoló egyetlen lapot lerakna, kiosztja a felületet: kihúz egy
vonalat, szárazon lerak egy sort, és eldönti, hova essen a vágás, hogy a
helyiség egyenesnek látsszon. Ez az a fél óra, ami eldönti, hogy észreveszed-e
a fürdőszobát — és pontosan az, amit egy amatőr kihagy.

Nem kitalált metafora: a cég saját fotógalériája tele van vele. Lézervonal a
frissen kent aljzaton (`IMG_5496`), egy egész falnyi piros burkolókereszt
(`IMG_1858`), egy folyosó padlója kiosztva, mielőtt egy lap is fixen állna
(`IMG_0872`), vízmérték a friss metrócsempén (`IMG_9494`).

Ezért az oldal ki van osztva, nem fel van díszítve. Minden szakasz egy
alapvonalon ül: egy hajszálvonal, a bal margónál egy állomásjellel — ahogy egy
kihúzott zsinór jelöli, hol kezdődik a sor. Ez az egyetlen díszítés az oldalon.

**A három hordozó eszköz**

1. **A kiosztás-jele** (`components/ui/Eyebrow.tsx`) — 22×12 px SVG: egy
   vízszintes vonal, rajta egy rövid függőleges tick. Egy motívum,
   fegyelmezetten ismételve. Nem lesz belőle keret, minta vagy háttérrács.
   Ebből következik, hogy nem is került az oldalra teljes szélességű raszter:
   az nem textúra lenne, hanem kerítés.
2. **A kontaktmásolat** — öt valódi munka az *első képernyőn*, jobbra kifutva.
   A sablonból örökölt, és itt is áll: a bizonyíték ne az oldal aljára várjon.
3. **A súlyugrás** — a display 300-on fut, és csak az ígéretet hordozó szavak
   ugranak 800-ra, ugyanabban a sorban. `„Budapesti lakásfelújítás, *az utolsó
   fugáig*"`.

**Amit a koncepció nem enged.** Nincs második akcentus. Nincs második
ikoncsalád a lucide-react mellett. A szolgáltatás-sávokból nem lesz 3-as
ikonkártya-rács. A logóban lévő zöld és a trombita sárgája a logóban marad: egy
oldal négy színnel nem akcentusos, hanem tarka.

---

## Paletta

A logóból mintavételezve: a lekerekített csempe `#4DB8C4` türkizből `#6EBC66`
zöldbe fut, a ház körvonala és a szóvédjegy `#094165` sötétkék, a háttér meleg
krém.

- A **türkiz** lett az akcióhang.
- A **sötétkék** lett egyszerre a tinta és a halk másodhang.
- A **krém kihűtött**: `#F1F4F2` vakolatfehér. Meleg krém + magas kontrasztú
  serif + terrakotta akcentus a jelenlegi AI-design legjellemzőbb alapbeállítása;
  a márka krémje valódi, de ebben a formában nem választás lett volna.

A keret hűvös és pontos, minden meleg szín az oldalon fényképből jön: nyers
tégla, tölgy munkalap, okker oromfal. Ez a feszültség maga a lényeg — hűvös,
kimért keret meleg, kész szobák körül.

| token | érték | szerep |
|---|---|---|
| `--color-ink` | `#0a1a20` | sötét sávok |
| `--color-ink-raised` | `#132a33` | kiemelt felület sötéten |
| `--color-paper` | `#ffffff` | világos sáv |
| `--color-surface` | `#f1f4f2` | halk világos sáv |
| `--color-line` | `#dce4e2` | vonal világoson |
| `--color-text` | `#0e1d22` | szövegtörzs |
| `--color-slate` | `#4e5f63` | másodlagos szöveg |
| `--color-mist` | `#9fb2b6` | szöveg sötéten |
| `--color-flare` | `#3fc4d2` | kitöltés **tinta** felirattal |
| `--color-flare-bright` | `#69dce7` | ugyanaz, hover |
| `--color-flare-deep` | `#0b6c7c` | kitöltés **fehér** felirattal, és az akcentus mint szöveg világoson |
| `--color-steel` | `#83bdd4` | halk másodhang sötéten |
| `--color-steel-ink` | `#1b627f` | halk másodhang világoson |

### Kontrasztmátrix

Számolva, nem szemre. WCAG relatív luminancia, `tools/` nélkül is
reprodukálható. AA = 4.5:1.

| párosítás | arány | |
|---|---|---|
| text / paper | 17.25 | ✓ |
| text / surface | 15.57 | ✓ |
| slate / paper | 6.69 | ✓ |
| slate / surface | 6.04 | ✓ |
| mist / ink | 8.06 | ✓ |
| mist / ink-raised | 6.77 | ✓ |
| paper / ink | 17.77 | ✓ |
| **ink felirat flare kitöltésen** | 8.50 | ✓ |
| ink felirat flare-bright kitöltésen | 11.00 | ✓ |
| **fehér felirat flare-deep kitöltésen** | 6.09 | ✓ |
| flare-deep mint szöveg paper-en | 6.09 | ✓ |
| flare-deep mint szöveg surface-en | 5.50 | ✓ |
| steel / ink | 8.63 | ✓ |
| steel-ink / paper | 6.77 | ✓ |
| steel-ink / surface | 6.12 | ✓ |
| flare / ink (szemöldök sötéten) | 8.50 | ✓ |

**A két tiltott párosítás.** Mindkettő a sablonból örökölt szabály, itt
számszerűen rosszabb, mint a narancs eredetiben:

- `--color-flare` **soha nem szöveg fehéren** — 2.09:1. Világos felületen
  `--color-flare-deep` (6.09:1). Egy világos türkiz még a narancsnál is
  könnyebb, tehát még kevésbé fér bele.
- `--color-steel-ink` **soha nem szöveg tintán** — 1.97:1.

---

## Tipográfia

**Archivo** (display, 300/500/700/800) · **Public Sans** (törzs) ·
**IBM Plex Mono** (adat). Mind `latin-ext`-tel — a magyar `ő` és `ű` a
U+0150/0151 és U+0170/0171 kódponton él, a sima `latin` subseten kívül.

A display cseréje a Bricolage Grotesque-ről szándékos: az Archivo 300-as
foka 84 px-en nyugodt és széles, a 800-as valóban tömör, így a súlyugrás
döntésnek látszik, nem véletlennek. A `„Budapesti lakásfelújítás"` sor a
legmagasabb kockázat: mért sormagasság 1.02, a magyar `j` és `g` alsó szára
nem vágódik.

Sugár 2 px mindenütt; a pirula a gomboknak van fenntartva — ettől néz ki egy
gomb gombnak ezen az oldalon.

---

## Amiről az oldal hallgat

A vállalkozás sehol nem közöl alapítási évet, szakmában töltött éveket,
székhelyet, adószámot, cégjegyzékszámot vagy ügyfélszámot. Ezekből egy sem
lett kitalálva, és a helyük sem maradt üresen:

- a hero szemöldökében az alapítási év helyén a **két tulajdonos neve** áll;
- a hero számlálója nem évszám, hanem a **`data/galeria.ts` hossza** — 113
  saját munkafotó. Kódból származik, tehát nem tud elcsúszni, és pontosan ez
  az oldal érve;
- a négy bizalmi adat mind visszavezethető a cég saját mondatára;
- a láblécben és a kapcsolat-kártyán a cégadatok helyére a **két név és a két
  telefonszám** került. Egy kétfős vállalkozásnál ez amúgy is erősebb jel.

A hiányzó tételek `// TODO(ügyfél)` jelöléssel a `data/kontakt.ts`,
`data/site.ts` és `data/szolgaltatasok.ts` fájlokban állnak — így a felmérési
beszélgetés kérdéslistája lesznek belőlük.

Az árak forrása JóSzaki 2026-os munkadíjtáblái, tételesen a
`data/kalkulator.ts` fejlécében. A régi oldal Pexels-stockfotói közül egy sem
került át; mind a 113 kép a cég saját galériájából való.

---

## Ellenőrizve, nem feltételezve

- `npm run build` tiszta — 10 útvonal, nincs típushiba
- minden oldal 200, nincs konzolhiba egyetlen nézetben sem
- nincs vízszintes túlcsordulás 320 / 375 / 414 / 768 / 1024 / 1280 / 1600 /
  1920 px-en
- minden érintőfelület ≥ 44 px 375 px-en (a `sr-only` ugrólinket kivéve, ami
  fókuszra nő teljes méretűre)
- kalkulátor: 25 m² bontás + 25 m² burkolás + 30 m² festés = **798 500 Ft**,
  kézzel és a felületen egyaránt (`tools/calc-check.mjs`)
- `ő` és `ű` mindhárom betűtípusban rendben

**Amit a futtatás megfogott, és enélkül nem látszott volna:**

1. A hero fotója a sablon eredeti gradiensével sáros lett — az `IMG_5179`
   eleve sötét konyha, a rárakott `ink/70` egyetlen értékre lapította az egész
   első képernyőt. A fénykép már nem fényképként olvasódott.
2. A galéria kategóriánként volt rendezve, így a kezdőlapi ízelítő **első öt
   képe ugyanabból a zöld fürdőszobából jött** — úgy nézett ki, mintha egyetlen
   munkájuk lenne. A generátor most körkörösen keveri a kategóriákat.
3. A folyamat-szakasz jobb fele 1440 px-en üresen maradt; hibának látszott, nem
   levegőnek. Nagy képernyőn kétoszlopos lett, tapadó címsorral.
4. A galéria szűrőgombjai 38 px magasak voltak, a kapcsolat-oldal telefon- és
   e-mail linkjei 20 px-esek — mind a 44 px-es küszöb alatt.
5. A kalkulátor jelölőnégyzetei rendszerkékek voltak (a sablonból örökölt hiba),
   a hero számlálója pedig mobilon két sorba tört: „113" / „db".
6. Az `IMG_9440` és a `c777d0ba…` fájlnevek nem egyeztek a feltételezettel — a
   `tools/build_galeria.py` most a lemezhez validál, és hibás listából nem
   generál.
